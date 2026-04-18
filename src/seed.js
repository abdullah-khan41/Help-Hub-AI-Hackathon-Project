import { detectCategory, detectUrgency, summarizeRequest } from "./lib/ai"

const now = Date.now()

const sampleRequests = [
  {
    id: "req-1001",
    title: "Need React state management guidance for capstone",
    description:
      "I am building a student dashboard in React and getting confused between Context API and Zustand. Need best approach for team project.",
    tags: ["react", "state", "project"],
    category: "Technical",
    urgency: "High",
    location: "Karachi",
    skill: "React",
    status: "Open",
    createdAt: now - 1000 * 60 * 60 * 4,
    ownerId: "user-01",
    ownerName: "Areeba",
    helpers: ["Hamza"],
  },
  {
    id: "req-1002",
    title: "Need resume review before internship fair",
    description:
      "My internship fair is tomorrow and I need someone to polish bullet points and achievements.",
    tags: ["resume", "career", "internship"],
    category: "Career",
    urgency: "Critical",
    location: "Lahore",
    skill: "Career",
    status: "Open",
    createdAt: now - 1000 * 60 * 60 * 8,
    ownerId: "user-02",
    ownerName: "Sana",
    helpers: [],
  },
  {
    id: "req-1003",
    title: "Looking for accountability partner for DSA",
    description:
      "I need a partner who can do daily check-ins while I practice arrays and graphs for interviews.",
    tags: ["dsa", "accountability", "interview"],
    category: "Academic",
    urgency: "Medium",
    location: "Islamabad",
    skill: "Problem Solving",
    status: "Solved",
    createdAt: now - 1000 * 60 * 60 * 24,
    ownerId: "user-03",
    ownerName: "Ali",
    helpers: ["Hina", "Usman"],
  },
]

const requests = sampleRequests.map((request) => {
  const category = request.category || detectCategory(`${request.title} ${request.description}`)
  const urgency = request.urgency || detectUrgency(`${request.title} ${request.description}`)
  return {
    ...request,
    category,
    urgency,
    aiSummary: summarizeRequest({ ...request, category, urgency }),
  }
})

export const seedAccounts = [
  {
    id: "acc-demo-1",
    name: "Guest User",
    email: "guest@helplytics.ai",
    password: "123456",
    role: "Both",
    skills: ["React", "Mentoring"],
    interests: ["Career Growth", "Productivity"],
    location: "Karachi",
    bio: "Building better communities through learning.",
    badges: ["Early Contributor"],
    trustScore: 71,
  },
  {
    id: "acc-demo-2",
    name: "Areeba",
    email: "areeba@helplytics.ai",
    password: "123456",
    role: "Need Help",
    skills: ["UI Basics"],
    interests: ["Frontend", "Career"],
    location: "Karachi",
    bio: "I love building product ideas with peers.",
    badges: ["Community Starter"],
    trustScore: 74,
  },
]

export const initialState = {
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
  isAuthenticated: false,
  users: [
    { id: "helper-1", name: "Hamza", points: 420, badges: ["Speed Helper"], trustScore: 91 },
    { id: "helper-2", name: "Hina", points: 390, badges: ["Top Mentor"], trustScore: 88 },
    { id: "helper-3", name: "Usman", points: 340, badges: ["Reliable"], trustScore: 84 },
  ],
  accounts: seedAccounts,
  requests,
  messages: [
    {
      id: "msg-1",
      requestId: "req-1001",
      from: "Hamza",
      to: "Areeba",
      text: "Can you share your current app structure? I can suggest a clean state flow.",
      time: now - 1000 * 60 * 40,
    },
  ],
  notifications: [
    {
      id: "not-1",
      type: "request",
      text: "A new high-priority request needs frontend mentorship.",
      read: false,
      time: now - 1000 * 60 * 30,
    },
    {
      id: "not-2",
      type: "status",
      text: "Your last helped request was marked solved.",
      read: true,
      time: now - 1000 * 60 * 120,
    },
  ],
}
