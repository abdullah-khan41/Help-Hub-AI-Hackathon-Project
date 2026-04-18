import { useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"

const initialSignup = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "Both",
}

const initialLogin = {
  email: "guest@helplytics.ai",
  password: "123456",
}

export default function AuthPage() {
  const { loginUser, registerUser, isAuthenticated } = useApp()
  const navigate = useNavigate()

  const [mode, setMode] = useState("login")
  const [loginForm, setLoginForm] = useState(initialLogin)
  const [signupForm, setSignupForm] = useState(initialSignup)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const helperText = useMemo(
    () =>
      mode === "login"
        ? "Demo login: guest@helplytics.ai / 123456"
        : "Signup ke baad onboarding page par skills aur interests set karein.",
    [mode],
  )

  const onLogin = async (event) => {
    event.preventDefault()
    setError("")
    setLoading(true)

    try {
      await loginUser(loginForm)
      navigate("/dashboard")
    } catch (err) {
      setError(err.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  const onSignup = async (event) => {
    event.preventDefault()
    setError("")

    if (signupForm.password.length < 6) {
      setError("Password minimum 6 characters hona chahiye.")
      return
    }

    if (signupForm.password !== signupForm.confirmPassword) {
      setError("Password match nahi kar raha.")
      return
    }

    setLoading(true)
    try {
      await registerUser(signupForm)
      navigate("/onboarding")
    } catch (err) {
      setError(err.message || "Signup failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page-grid">
      <PageHeader
        title="Login / Signup"
        subtitle="Batch 17 flow: account auth + role selection + onboarding + request collaboration."
        action={isAuthenticated ? <Link className="btn btn-secondary" to="/dashboard">Go to Dashboard</Link> : null}
      />

      <section className="auth-wrap">
        <article className="auth-side">
          <p className="eyebrow">Helplytics Identity</p>
          <h2>Join the support network</h2>
          <p>
            Yeh auth flow Supabase/Firebase-ready architecture ke saath banaya gaya hai. Env keys add karein to cloud auth use hoga,
            warna local demo auth work karega.
          </p>
          <ul>
            <li>Role-based sign up: Need Help / Can Help / Both</li>
            <li>Onboarding redirect with AI suggestions</li>
            <li>Persistent user sessions through storage</li>
          </ul>
          <p className="pill" style={{ marginTop: "12px" }}>{helperText}</p>
        </article>

        <article className="auth-card">
          <div className="btn-row" style={{ marginBottom: "12px" }}>
            <button type="button" className={`btn ${mode === "login" ? "" : "btn-secondary"}`} onClick={() => setMode("login")}>Login</button>
            <button type="button" className={`btn ${mode === "signup" ? "" : "btn-secondary"}`} onClick={() => setMode("signup")}>Signup</button>
          </div>

          {mode === "login" ? (
            <form className="form-grid" onSubmit={onLogin}>
              <label>Email
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
              </label>

              <label>Password
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((prev) => ({ ...prev, password: e.target.value }))}
                  required
                />
              </label>

              <button className="btn" type="submit" disabled={loading}>{loading ? "Please wait..." : "Login"}</button>
            </form>
          ) : (
            <form className="form-grid" onSubmit={onSignup}>
              <label>Name
                <input
                  value={signupForm.name}
                  onChange={(e) => setSignupForm((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </label>

              <label>Email
                <input
                  type="email"
                  value={signupForm.email}
                  onChange={(e) => setSignupForm((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
              </label>

              <label>Password
                <input
                  type="password"
                  value={signupForm.password}
                  onChange={(e) => setSignupForm((prev) => ({ ...prev, password: e.target.value }))}
                  required
                />
              </label>

              <label>Confirm Password
                <input
                  type="password"
                  value={signupForm.confirmPassword}
                  onChange={(e) => setSignupForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                  required
                />
              </label>

              <label>Role
                <select value={signupForm.role} onChange={(e) => setSignupForm((prev) => ({ ...prev, role: e.target.value }))}>
                  <option>Need Help</option>
                  <option>Can Help</option>
                  <option>Both</option>
                </select>
              </label>

              <button className="btn" type="submit" disabled={loading}>{loading ? "Please wait..." : "Create Account"}</button>
            </form>
          )}

          {error ? <p style={{ color: "#dc2626", marginTop: "10px" }}>{error}</p> : null}
        </article>
      </section>
    </section>
  )
}
