const CATEGORY_RULES = {
  Academic: ["study", "assignment", "exam", "course", "math", "science", "coding", "research"],
  Career: ["resume", "interview", "job", "portfolio", "linkedin", "career"],
  Technical: ["bug", "react", "javascript", "node", "api", "database", "deploy"],
  Personal: ["focus", "motivation", "stress", "time", "habit", "balance"],
  Community: ["event", "volunteer", "team", "collaboration", "club", "community"],
}

const URGENCY_RULES = {
  Critical: ["urgent", "asap", "today", "deadline", "blocked", "immediately"],
  High: ["soon", "tomorrow", "quick", "important", "stuck"],
  Medium: ["this week", "guidance", "help", "support"],
}

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "from", "that", "this", "need", "help", "please", "about", "into", "have", "what", "when", "where", "your", "you",
])

function normalize(text = "") {
  return text.toLowerCase().trim()
}

export function detectCategory(text = "") {
  const source = normalize(text)
  let best = "General"
  let score = 0

  Object.entries(CATEGORY_RULES).forEach(([category, keywords]) => {
    const hits = keywords.filter((keyword) => source.includes(keyword)).length
    if (hits > score) {
      score = hits
      best = category
    }
  })

  return best
}

export function detectUrgency(text = "") {
  const source = normalize(text)

  for (const [urgency, keywords] of Object.entries(URGENCY_RULES)) {
    if (keywords.some((keyword) => source.includes(keyword))) {
      return urgency
    }
  }

  return "Low"
}

export function suggestTags(text = "") {
  const source = normalize(text)
  const words = source
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3 && !STOP_WORDS.has(word))

  const unique = [...new Set(words)]
  return unique.slice(0, 5)
}

export function rewriteDescription(text = "") {
  if (!text.trim()) return ""

  const cleaned = text
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^\w/, (letter) => letter.toUpperCase())

  if (cleaned.length < 70) {
    return `${cleaned}. I would appreciate step-by-step guidance and practical examples.`
  }

  return `${cleaned} Please include actionable steps I can follow immediately.`
}

export function summarizeRequest(request) {
  const topTags = request.tags?.slice(0, 3).join(", ") || "general support"
  return `${request.title} needs ${request.category.toLowerCase()} support with ${request.urgency.toLowerCase()} priority. Focus areas: ${topTags}.`
}

export function suggestUserSkills(skills = [], interests = []) {
  const merged = [...skills, ...interests].map((item) => item.toLowerCase())
  const recommendations = []

  if (merged.some((item) => item.includes("design"))) recommendations.push("UI Feedback")
  if (merged.some((item) => item.includes("react") || item.includes("javascript"))) recommendations.push("Frontend Mentoring")
  if (merged.some((item) => item.includes("writing") || item.includes("content"))) recommendations.push("Documentation Support")
  if (merged.some((item) => item.includes("math") || item.includes("data"))) recommendations.push("Data Analysis Help")
  if (recommendations.length === 0) recommendations.push("Peer Accountability", "Beginner Q&A")

  return recommendations.slice(0, 4)
}

export function suggestHelpNeeds(interests = []) {
  const merged = interests.map((item) => item.toLowerCase())
  const opportunities = []

  if (merged.some((item) => item.includes("career"))) opportunities.push("Mock interview prep")
  if (merged.some((item) => item.includes("coding") || item.includes("react"))) opportunities.push("System design basics")
  if (merged.some((item) => item.includes("startup"))) opportunities.push("Go-to-market strategy")
  if (opportunities.length === 0) opportunities.push("Productivity coaching", "Project planning")

  return opportunities.slice(0, 3)
}

export function buildAiInsights(requests = []) {
  const open = requests.filter((request) => request.status === "Open").length
  const solved = requests.filter((request) => request.status === "Solved").length

  const byCategory = requests.reduce((acc, request) => {
    acc[request.category] = (acc[request.category] || 0) + 1
    return acc
  }, {})

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]?.[0] || "General"

  const urgentBacklog = requests.filter(
    (request) => request.status === "Open" && ["Critical", "High"].includes(request.urgency),
  ).length

  return {
    open,
    solved,
    topCategory,
    urgentBacklog,
    recommendation:
      urgentBacklog > 2
        ? "Assign a rapid-response helper pod for high-priority requests."
        : "Backlog is healthy. Encourage peer mentoring for new members.",
  }
}
