import { hasSupabaseEnv, supabase } from "./supabaseClient"

const ACCOUNT_KEY = "helplytics_accounts_v1"

function readLocalAccounts(seed = []) {
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY)
    if (!raw) return seed
    return JSON.parse(raw)
  } catch {
    return seed
  }
}

function writeLocalAccounts(accounts = []) {
  try {
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts))
  } catch {
    // ignore storage write failures
  }
}

export async function signUp(payload, seedAccounts = []) {
  const { name, email, password, role } = payload

  if (hasSupabaseEnv && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, role },
      },
    })

    if (error) throw new Error(error.message)

    return {
      id: data.user?.id || `supa-${Date.now()}`,
      name,
      email,
      role,
      location: "Remote",
      skills: [],
      interests: [],
      trustScore: 70,
      badges: ["New Member"],
      bio: "Excited to collaborate with the community.",
    }
  }

  const accounts = readLocalAccounts(seedAccounts)
  if (accounts.some((account) => account.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("Account already exists with this email.")
  }

  const newAccount = {
    id: `acc-${Date.now()}`,
    name,
    email,
    password,
    role,
    location: "Karachi",
    skills: [],
    interests: [],
    trustScore: 70,
    badges: ["New Member"],
    bio: "Excited to collaborate with the community.",
  }

  writeLocalAccounts([newAccount, ...accounts])
  return newAccount
}

export async function signIn(payload, seedAccounts = []) {
  const { email, password } = payload

  if (hasSupabaseEnv && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message)

    return {
      id: data.user?.id || `supa-${Date.now()}`,
      name: data.user?.user_metadata?.name || email.split("@")[0],
      email,
      role: data.user?.user_metadata?.role || "Both",
      location: "Remote",
      skills: [],
      interests: [],
      trustScore: 75,
      badges: ["Verified Member"],
      bio: "Connected via Supabase authentication.",
    }
  }

  const accounts = readLocalAccounts(seedAccounts)
  const found = accounts.find((account) => account.email.toLowerCase() === email.toLowerCase())

  if (!found || found.password !== password) {
    throw new Error("Invalid email or password.")
  }

  return found
}

export async function signOut() {
  if (hasSupabaseEnv && supabase) {
    const { error } = await supabase.auth.signOut()
    if (error) throw new Error(error.message)
  }
}

export function syncLocalAccounts(seedAccounts = []) {
  const local = readLocalAccounts(seedAccounts)
  if (local.length === 0 && seedAccounts.length > 0) {
    writeLocalAccounts(seedAccounts)
    return seedAccounts
  }
  return local
}
