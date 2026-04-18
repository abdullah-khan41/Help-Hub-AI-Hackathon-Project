import { Navigate, Route, Routes } from "react-router-dom"
import AppLayout from "./components/AppLayout"
import AdminPage from "./pages/AdminPage"
import AICenterPage from "./pages/AICenterPage"
import AuthPage from "./pages/AuthPage"
import CreateRequestPage from "./pages/CreateRequestPage"
import DashboardPage from "./pages/DashboardPage"
import ExplorePage from "./pages/ExplorePage"
import LandingPage from "./pages/LandingPage"
import LeaderboardPage from "./pages/LeaderboardPage"
import MessagesPage from "./pages/MessagesPage"
import NotificationsPage from "./pages/NotificationsPage"
import OnboardingPage from "./pages/OnboardingPage"
import ProfilePage from "./pages/ProfilePage"
import RequestDetailPage from "./pages/RequestDetailPage"

function NotFoundPage() {
  return (
    <section className="page-grid">
      <article className="card">
        <h1>404</h1>
        <p>Page not found.</p>
      </article>
    </section>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/create" element={<CreateRequestPage />} />
        <Route path="/request/:id" element={<RequestDetailPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/ai-center" element={<AICenterPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
