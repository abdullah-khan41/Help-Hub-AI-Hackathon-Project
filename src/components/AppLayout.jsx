import { NavLink, Outlet } from "react-router-dom"
import { useApp } from "../context/AppContext"

const navItems = [
  ["/dashboard", "Dashboard"],
  ["/explore", "Explore"],
  ["/create", "Create"],
  ["/leaderboard", "Leaderboard"],
  ["/notifications", "Notifications"],
  ["/profile", "Profile"],
]

export default function AppLayout() {
  const { currentUser, notifications, isAuthenticated, logoutUser } = useApp()
  const unreadCount = notifications.filter((notification) => !notification.read).length

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container nav">
          <NavLink className="brand" to="/">
            <span className="brand-badge">H</span>
            <span>Helplytics AI</span>
          </NavLink>

          <nav className="nav-links">
            {navItems.map(([path, label]) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-links">
            <span className="pill">{currentUser.name} • {unreadCount} alerts</span>
            {!isAuthenticated ? (
              <NavLink className="btn btn-secondary" to="/auth">Login</NavLink>
            ) : (
              <button className="btn btn-secondary" onClick={logoutUser}>Logout</button>
            )}
          </div>
        </div>
      </header>

      <main className="container main-content">
        <Outlet />
      </main>
    </div>
  )
}
