import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { buildAiInsights, detectCategory, detectUrgency, rewriteDescription, summarizeRequest, suggestTags } from "../lib/ai"
import { signIn, signOut, signUp, syncLocalAccounts } from "../lib/authService"
import { loadState, saveState } from "../lib/storage"
import { initialState, seedAccounts } from "../seed"

const AppContext = createContext(null)

function uid(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36)}`
}

export function AppProvider({ children }) {
  const [state, setState] = useState(() => loadState(initialState))

  useEffect(() => {
    const syncedAccounts = syncLocalAccounts(seedAccounts)
    setState((prev) => (prev.accounts?.length ? prev : { ...prev, accounts: syncedAccounts }))
  }, [])

  useEffect(() => {
    saveState(state)
  }, [state])

  const setCurrentUser = (payload) => {
    setState((prev) => ({
      ...prev,
      currentUser: { ...prev.currentUser, ...payload },
      isAuthenticated: true,
      accounts: prev.accounts.map((account) =>
        account.email === prev.currentUser.email ? { ...account, ...payload } : account,
      ),
    }))
  }

  const registerUser = async (payload) => {
    const account = await signUp(payload, state.accounts || seedAccounts)

    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      currentUser: account,
      accounts: [
        account,
        ...prev.accounts.filter((item) => item.email.toLowerCase() !== account.email.toLowerCase()),
      ],
    }))

    return account
  }

  const loginUser = async (payload) => {
    const account = await signIn(payload, state.accounts || seedAccounts)

    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      currentUser: {
        ...prev.currentUser,
        ...account,
      },
      accounts: prev.accounts,
    }))

    return account
  }

  const logoutUser = async () => {
    await signOut()

    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
      currentUser: {
        id: "guest-mode",
        name: "Visitor",
        role: "Need Help",
        email: "visitor@local",
        skills: [],
        interests: [],
        location: "Remote",
        bio: "Please login or signup to personalize this account.",
        badges: ["Visitor"],
        trustScore: 60,
      },
    }))
  }

  const addNotification = (text, type = "update") => {
    const next = {
      id: uid("not"),
      text,
      type,
      read: false,
      time: Date.now(),
    }

    setState((prev) => ({ ...prev, notifications: [next, ...prev.notifications] }))
  }

  const createRequest = (payload) => {
    const baseText = `${payload.title} ${payload.description}`
    const category = payload.category || detectCategory(baseText)
    const urgency = payload.urgency || detectUrgency(baseText)
    const tags = payload.tags?.length ? payload.tags : suggestTags(baseText)
    const enhancedDescription = rewriteDescription(payload.description)

    const request = {
      id: uid("req"),
      title: payload.title,
      description: enhancedDescription,
      tags,
      category,
      urgency,
      location: payload.location || state.currentUser.location || "Remote",
      skill: payload.skill || tags[0] || "General",
      status: "Open",
      createdAt: Date.now(),
      ownerId: state.currentUser.id,
      ownerName: state.currentUser.name,
      helpers: [],
      aiSummary: summarizeRequest({ title: payload.title, category, urgency, tags }),
    }

    setState((prev) => ({ ...prev, requests: [request, ...prev.requests] }))
    addNotification(`New request posted: ${request.title}`, "request")
    return request
  }

  const volunteerForRequest = (requestId) => {
    const helperName = state.currentUser.name

    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((request) =>
        request.id === requestId && !request.helpers.includes(helperName)
          ? { ...request, helpers: [...request.helpers, helperName] }
          : request,
      ),
    }))

    addNotification(`You volunteered to help on request ${requestId}.`, "response")
  }

  const markSolved = (requestId) => {
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((request) =>
        request.id === requestId ? { ...request, status: "Solved" } : request,
      ),
      currentUser: {
        ...prev.currentUser,
        trustScore: Math.min(99, prev.currentUser.trustScore + 2),
      },
    }))

    addNotification(`Request ${requestId} has been marked solved.`, "status")
  }

  const addMessage = (requestId, text, to = "Community") => {
    const msg = {
      id: uid("msg"),
      requestId,
      from: state.currentUser.name,
      to,
      text,
      time: Date.now(),
    }

    setState((prev) => ({ ...prev, messages: [msg, ...prev.messages] }))
    addNotification("New message sent successfully.", "message")
  }

  const markNotificationRead = (id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    }))
  }

  const leaderboard = useMemo(() => {
    const helperPoints = {}

    state.requests.forEach((request) => {
      request.helpers.forEach((helper) => {
        helperPoints[helper] = (helperPoints[helper] || 0) + (request.status === "Solved" ? 35 : 20)
      })
    })

    const seeded = state.users.map((user) => ({
      name: user.name,
      points: (helperPoints[user.name] || 0) + user.points,
      trustScore: user.trustScore,
      badges: user.badges,
    }))

    if (!seeded.find((user) => user.name === state.currentUser.name)) {
      seeded.push({
        name: state.currentUser.name,
        points: helperPoints[state.currentUser.name] || 0,
        trustScore: state.currentUser.trustScore,
        badges: state.currentUser.badges || ["Rising Helper"],
      })
    }

    return seeded.sort((a, b) => b.points - a.points)
  }, [state.requests, state.users, state.currentUser])

  const aiInsights = useMemo(() => buildAiInsights(state.requests), [state.requests])

  const value = {
    ...state,
    leaderboard,
    aiInsights,
    setCurrentUser,
    registerUser,
    loginUser,
    logoutUser,
    createRequest,
    volunteerForRequest,
    markSolved,
    addMessage,
    markNotificationRead,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used inside AppProvider")
  }
  return context
}
