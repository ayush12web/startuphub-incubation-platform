
import React, { useState } from "react";
import "./MentorMessages.css";

const initialMessages = [
  {
    id: 1,
    name: "Ananya Rao",
    startup: "EcoLoop",
    initials: "AR",
    message: "Hello Dr. Sen, I have updated our business proposal. Could you please review it?",
    time: "10:30 AM",
    unread: true,
  },
  {
    id: 2,
    name: "Arjun Mehta",
    startup: "MediSync AI",
    initials: "AM",
    message: "Thank you for your feedback on our product strategy.",
    time: "Yesterday",
    unread: true,
  },
  {
    id: 3,
    name: "Rohan Patel",
    startup: "FarmFlow",
    initials: "RP",
    message: "Can we schedule another session this week?",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 4,
    name: "Ishita Verma",
    startup: "SkillBridge",
    initials: "IV",
    message: "I have completed the milestones we discussed.",
    time: "Dec 5",
    unread: false,
  },
];

function MentorMessages() {
  const [messages, setMessages] = useState(initialMessages);
  const [selected, setSelected] = useState(initialMessages[0]);
  const [reply, setReply] = useState("");
  const [search, setSearch] = useState("");
  const [sentMessages, setSentMessages] = useState([]);

  const filteredMessages = messages.filter((message) =>
    `${message.name} ${message.startup}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openMessage = (message) => {
    setSelected(message);
    setMessages((prev) =>
      prev.map((item) =>
        item.id === message.id ? { ...item, unread: false } : item
      )
    );
  };

  const sendReply = (e) => {
    e.preventDefault();

    if (!reply.trim() || !selected) return;

    setSentMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        messageId: selected.id,
        text: reply.trim(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    setReply("");
  };

  return (
    <div className="mentor-messages-page">
      <div className="mm-heading">
        <div>
          <span className="mm-eyebrow">COMMUNICATION</span>
          <h1>Messages</h1>
          <p>Stay connected with founders and your assigned startups.</p>
        </div>
      </div>

      <div className="mm-layout">
        <section className="mm-inbox">
          <div className="mm-inbox-heading">
            <h3>Inbox</h3>
            <span>{messages.filter((m) => m.unread).length} unread</span>
          </div>

          <div className="mm-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search conversations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="mm-conversation-list">
            {filteredMessages.map((message) => (
              <button
                key={message.id}
                className={`mm-conversation ${
                  selected?.id === message.id ? "active" : ""
                }`}
                onClick={() => openMessage(message)}
              >
                <div className="mm-person-avatar">
                  {message.initials}
                </div>

                <div className="mm-conversation-info">
                  <div className="mm-conversation-top">
                    <b>{message.name}</b>
                    <small>{message.time}</small>
                  </div>
                  <span>{message.startup}</span>
                  <p>{message.message}</p>
                </div>

                {message.unread && <i className="mm-unread-dot" />}
              </button>
            ))}

            {filteredMessages.length === 0 && (
              <p className="mm-empty">No conversations found.</p>
            )}
          </div>
        </section>

        <section className="mm-chat">
          {selected ? (
            <>
              <div className="mm-chat-header">
                <div className="mm-person-avatar">
                  {selected.initials}
                </div>
                <div>
                  <h3>{selected.name}</h3>
                  <span>{selected.startup} · Founder</span>
                </div>
              </div>

              <div className="mm-chat-body">
                <div className="mm-date-divider">
                  <span>Conversation</span>
                </div>

                <div className="mm-received-message">
                  <span className="mm-message-sender">
                    {selected.name}
                  </span>
                  <p>{selected.message}</p>
                  <small>{selected.time}</small>
                </div>

                {sentMessages
                  .filter((item) => item.messageId === selected.id)
                  .map((item) => (
                    <div className="mm-sent-message" key={item.id}>
                      <p>{item.text}</p>
                      <small>{item.time} · You</small>
                    </div>
                  ))}
              </div>

              <form className="mm-reply-box" onSubmit={sendReply}>
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                />
                <button type="submit" disabled={!reply.trim()}>
                  Send ➤
                </button>
              </form>
            </>
          ) : (
            <div className="mm-no-selection">
              <span>✉</span>
              <h3>Select a conversation</h3>
              <p>Choose a founder from your inbox to view messages.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default MentorMessages;
