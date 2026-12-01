const messages = [
  { author: "Maya", time: "10:42", message: "Hey! Have you seen the new project brief?" },
  { author: "You", time: "10:44", message: "Just opened it — the goals look great." },
  { author: "Maya", time: "10:45", message: "I’ll put together a few ideas for the first iteration." },
];

function Chat() {
  return (
    <main className="chat-page">
      <header className="chat-header">
        <a href="/" className="back-link">← Portfolio</a>
        <span className="chat-label">PROJECT DEMO / CHAT</span>
      </header>
      <section className="chat-shell">
        <aside className="chat-sidebar">
          <p className="eyebrow">Messages</p>
          <div className="conversation active">
            <span className="avatar">M</span>
            <span><strong>Maya Chen</strong><small>Let’s get started…</small></span>
          </div>
          <div className="conversation">
            <span className="avatar avatar-alt">D</span>
            <span><strong>Design team</strong><small>3 members</small></span>
          </div>
        </aside>
        <section className="conversation-view">
          <div className="conversation-title">
            <span className="avatar">M</span>
            <div><h1>Maya Chen</h1><p>Online</p></div>
          </div>
          <div className="messages">
            {messages.map((message) => (
              <article className={`message ${message.author === "You" ? "mine" : ""}`} key={message.time}>
                <p>{message.message}</p>
                <span>{message.author} · {message.time}</span>
              </article>
            ))}
          </div>
          <form className="message-form" onSubmit={(event) => event.preventDefault()}>
            <label className="visually-hidden" htmlFor="message">Write a message</label>
            <input id="message" placeholder="Write a message…" />
            <button type="submit" aria-label="Send message">↑</button>
          </form>
        </section>
      </section>
    </main>
  );
}

export default Chat;
