import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"

export default function NotificationsPage() {
  const { notifications, markNotificationRead } = useApp()

  return (
    <section className="page-grid">
      <PageHeader title="Notifications" subtitle="New requests, help updates, aur status changes ka live feed." />

      <section className="card list-stack">
        {notifications.map((notification) => (
          <article key={notification.id} className={`notification ${notification.read ? "" : "new"}`}>
            <p>{notification.text}</p>
            <p className="label">{new Date(notification.time).toLocaleString()}</p>
            {!notification.read ? (
              <button className="btn ghost" onClick={() => markNotificationRead(notification.id)}>Mark Read</button>
            ) : null}
          </article>
        ))}
      </section>
    </section>
  )
}
