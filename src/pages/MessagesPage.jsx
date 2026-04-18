import { useMemo, useState } from "react"
import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"

export default function MessagesPage() {
  const { requests, messages, addMessage } = useApp()
  const [requestId, setRequestId] = useState(requests[0]?.id || "")
  const [text, setText] = useState("")

  const thread = useMemo(
    () => messages.filter((message) => !requestId || message.requestId === requestId).sort((a, b) => b.time - a.time),
    [messages, requestId],
  )

  const onSubmit = (event) => {
    event.preventDefault()
    if (!text.trim() || !requestId) return
    addMessage(requestId, text.trim())
    setText("")
  }

  return (
    <section className="page-grid">
      <PageHeader title="Interaction / Messaging" subtitle="Basic communication channel between helpers and request owners." />

      <form className="card form-grid" onSubmit={onSubmit}>
        <label>Request
          <select value={requestId} onChange={(e) => setRequestId(e.target.value)}>
            {requests.map((request) => <option key={request.id} value={request.id}>{request.title}</option>)}
          </select>
        </label>
        <label>Message<textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Share update, ask follow-up, or offer support..." /></label>
        <button className="btn" type="submit">Send Message</button>
      </form>

      <section className="card list-stack">
        {thread.map((message) => (
          <article key={message.id} className="message-item">
            <p><strong>{message.from}</strong> → {message.to}</p>
            <p>{message.text}</p>
            <p className="label">{new Date(message.time).toLocaleString()}</p>
          </article>
        ))}
      </section>
    </section>
  )
}
