import React, { useState } from "react";
import { Link } from "react-router-dom";

const icon = (children, size = 22) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const searchIcon = icon(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.3-4.3" />
  </>,
  22
);

const topics = [
  {
    title: "Account opening",
    icon: icon(
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M19 8v6M22 11h-6" />
      </>
    ),
    links: [
      "Online account opening",
      "Offline account opening",
      "Company, partnership and HUF accounts",
      "NRI account opening",
      "Track account opening status",
    ],
  },
  {
    title: "Your account",
    icon: icon(
      <>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
    links: [
      "Segment activation",
      "Update mobile number or email",
      "Change bank details",
      "Add or edit nominee",
      "Close your account",
    ],
  },
  {
    title: "Funds",
    icon: icon(
      <>
        <path d="M3 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M3 7l12-4v4" />
        <circle cx="16.5" cy="14" r="1" />
      </>
    ),
    links: [
      "Add funds with UPI",
      "Withdraw funds",
      "Intraday margins",
      "Payout timings",
      "Failed or pending payments",
    ],
  },
  {
    title: "Trading and orders",
    icon: icon(
      <>
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 3 3 5-6" />
      </>
    ),
    links: [
      "Order types explained",
      "Why was my order rejected?",
      "Stop-loss and bracket orders",
      "Charges on every trade",
      "Market timings and holidays",
    ],
  },
  {
    title: "Mutual funds",
    icon: icon(
      <>
        <path d="M21 12A9 9 0 1 1 12 3v9z" />
        <path d="M15 3.5A9 9 0 0 1 20.5 9H15z" />
      </>
    ),
    links: [
      "Start a SIP",
      "Pause or cancel a SIP",
      "Redeem units",
      "Check fund returns",
      "Direct vs regular plans",
    ],
  },
  {
    title: "Reports and taxes",
    icon: icon(
      <>
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
        <path d="M14 3v6h6M8 13h8M8 17h6" />
      </>
    ),
    links: [
      "Download tax P&L report",
      "Contract notes",
      "Capital gains statement",
      "Annual statements",
      "Dividend and holding reports",
    ],
  },
];

const faqs = [
  {
    q: "How do I open an account?",
    a: "Sign up online with your PAN, Aadhaar and bank details. Most accounts are ready within one to two working days.",
  },
  {
    q: "How do I add funds?",
    a: "Open Funds in your dashboard, choose UPI or net banking and enter the amount. The money shows up in your account straight away.",
  },
  {
    q: "Why was my order rejected?",
    a: "The usual reasons are not enough margin, a price outside the allowed range, or a closed market. The order status shows the exact reason.",
  },
  {
    q: "How long do withdrawals take?",
    a: "Requests placed before 4 PM on a working day are usually credited to your bank account the same day.",
  },
  {
    q: "What are the brokerage charges?",
    a: "Equity delivery and direct mutual funds are free. Intraday and F&O trades cost a flat ₹20 per order. See the Pricing page for the full list.",
  },
  {
    q: "How do I download my tax report?",
    a: "Go to Insights, open Reports, pick the financial year and download the P&L statement.",
  },
];

const notices = [
  { date: "Trading holiday", text: "Markets are closed on 25 December." },
  { date: "Update", text: "Intraday leverage revised for selected stocks." },
  { date: "New", text: "Set up a SIP in under a minute from the Funds tab." },
  { date: "Maintenance", text: "Scheduled downtime this Sunday, 2 AM to 4 AM." },
];

const quickChips = [
  { label: "Track account opening", q: "account opening" },
  { label: "Segment activation", q: "segment" },
  { label: "Intraday margins", q: "margin" },
  { label: "Tax reports", q: "tax" },
];

const emptyForm = { topic: "", subject: "", name: "", email: "", message: "" };

function SupportPage() {
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [ticketId, setTicketId] = useState(null);

  const q = query.trim().toLowerCase();

  const shownTopics = topics
    .map((t) => {
      if (!q) return t;
      const titleHit = t.title.toLowerCase().includes(q);
      const links = titleHit
        ? t.links
        : t.links.filter((l) => l.toLowerCase().includes(q));
      return { ...t, links };
    })
    .filter((t) => t.links.length > 0);

  const shownFaqs = faqs.filter(
    (f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
  );

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const pickTopic = (topic, link) => {
    setForm((f) => ({ ...f, topic, subject: link }));
    setTicketId(null);
    const el = document.getElementById("ticket");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const submit = (e) => {
    e.preventDefault();
    setTicketId(Math.floor(1000 + Math.random() * 9000));
  };

  const reset = () => {
    setForm(emptyForm);
    setTicketId(null);
  };

  return (
    <>
      {/* Hero with search */}
      <section className="tv-support-hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h1>How can we help?</h1>
              <p>
                Search for an answer, browse help topics, or create a ticket and
                our team will get back to you.
              </p>
              <div className="tv-search">
                {searchIcon}
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Eg. how do I activate F&O"
                  aria-label="Search help topics"
                />
              </div>
              <div className="tv-chips">
                {quickChips.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    className="tv-chip"
                    onClick={() => setQuery(c.q)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <img
                src="/media/images/supportHero.png"
                alt="Help centre with a chat and a resolved ticket"
                className="tv-support-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="tv-section" id="topics">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
            <div>
              <h2 className="tv-h2 mb-1">Browse help topics</h2>
              <p className="tv-text mb-0">
                Pick a topic to start a ticket with the details filled in.
              </p>
            </div>
            {q && (
              <button
                type="button"
                className="btn btn-outline-primary tv-btn"
                onClick={() => setQuery("")}
              >
                Clear search
              </button>
            )}
          </div>

          {shownTopics.length === 0 ? (
            <div className="tv-empty">
              <p className="mb-3">
                No topics match "{query}". Try a different word, or ask us directly.
              </p>
              <a href="#ticket" className="btn btn-primary tv-btn">
                Create a ticket
              </a>
            </div>
          ) : (
            <div className="row g-4">
              {shownTopics.map((t) => (
                <div className="col-md-6 col-lg-4" key={t.title}>
                  <div className="tv-topic-card">
                    <h3>
                      <span className="tv-prod-ico">{t.icon}</span>
                      {t.title}
                    </h3>
                    <ul className="tv-topic-links">
                      {t.links.map((l) => (
                        <li key={l}>
                          <button type="button" onClick={() => pickTopic(t.title, l)}>
                            {l}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQ + updates */}
      <section className="tv-section tv-section-soft" id="faq">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <h2 className="tv-h2 mb-4">Common questions</h2>
              <div className="tv-faq">
                {shownFaqs.length === 0 && (
                  <p className="tv-text">
                    No questions match "{query}". Browse the topics above or
                    create a ticket.
                  </p>
                )}
                {shownFaqs.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>
                      {f.a}{" "}
                      {f.q.includes("brokerage") && (
                        <Link to="/pricing" className="tv-link">View pricing</Link>
                      )}
                    </p>
                  </details>
                ))}
              </div>
            </div>
            <div className="col-lg-5">
              <div className="tv-panel">
                <h3>Latest updates</h3>
                <ul className="tv-notice">
                  {notices.map((n) => (
                    <li key={n.text}>
                      <small>{n.date}</small>
                      {n.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ticket */}
      <section className="tv-section pb-0" id="ticket" style={{ scrollMarginTop: 80 }}>
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-5">
              <h2 className="tv-h2">Create a ticket</h2>
              <p className="tv-text mb-4">
                Can't find what you need? Tell us what happened and we will
                reply by email.
              </p>

              <div className="tv-contact-row">
                <span className="tv-prod-ico">
                  {icon(
                    <>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </>
                  )}
                </span>
                <div>
                  <strong>Email</strong>
                  <span>help@tradevista.example</span>
                </div>
              </div>
              <div className="tv-contact-row">
                <span className="tv-prod-ico">
                  {icon(
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                  )}
                </span>
                <div>
                  <strong>Phone</strong>
                  <span>1800-000-0000 (toll free)</span>
                </div>
              </div>
              <div className="tv-contact-row">
                <span className="tv-prod-ico">
                  {icon(
                    <>
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </>
                  )}
                </span>
                <div>
                  <strong>Support hours</strong>
                  <span>Monday to Saturday, 8 AM to 8 PM IST</span>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="tv-form-card">
                {ticketId ? (
                  <div className="tv-success">
                    <div className="tick">
                      {icon(<polyline points="5 12 10 17 19 7" />, 30)}
                    </div>
                    <h3 className="mb-2" style={{ fontWeight: 700 }}>
                      Your ticket is created
                    </h3>
                    <p className="tv-text mx-auto">
                      Reference number <strong>TV-{ticketId}</strong>. We will
                      reply to {form.email} within one working day.
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline-primary tv-btn mt-2"
                      onClick={reset}
                    >
                      Create another ticket
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="tv-topic">Topic</label>
                        <select
                          id="tv-topic"
                          className="form-select"
                          value={form.topic}
                          onChange={update("topic")}
                          required
                        >
                          <option value="" disabled>
                            Select a topic
                          </option>
                          {topics.map((t) => (
                            <option key={t.title} value={t.title}>
                              {t.title}
                            </option>
                          ))}
                          <option value="Something else">Something else</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="tv-subject">Subject</label>
                        <input
                          id="tv-subject"
                          className="form-control"
                          value={form.subject}
                          onChange={update("subject")}
                          placeholder="Short summary"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="tv-name">Your name</label>
                        <input
                          id="tv-name"
                          className="form-control"
                          value={form.name}
                          onChange={update("name")}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="tv-email">Email</label>
                        <input
                          id="tv-email"
                          type="email"
                          className="form-control"
                          value={form.email}
                          onChange={update("email")}
                          required
                        />
                      </div>
                      <div className="col-12">
                        <label htmlFor="tv-message">How can we help?</label>
                        <textarea
                          id="tv-message"
                          rows="4"
                          className="form-control"
                          value={form.message}
                          onChange={update("message")}
                          required
                        />
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-primary btn-lg tv-btn w-100">
                          Create ticket
                        </button>
                        <p className="tv-text small mt-3 mb-0">
                          This is a demo form. Your message is not sent anywhere.
                        </p>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default SupportPage;