import React from "react";
import { Link } from "react-router-dom";
import OpenAccount from "../OpenAccount";

const icon = (children) => (
  <svg
    viewBox="0 0 24 24"
    width="26"
    height="26"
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

const values = [
  {
    title: "Transparent pricing",
    text: "Flat fees, no hidden charges, and a clear list of every cost before you trade.",
    svg: icon(
      <>
        <path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" />
        <circle cx="7.5" cy="7.5" r="1.5" />
      </>
    ),
  },
  {
    title: "Technology first",
    text: "Fast, simple apps built in-house and improved every week from your feedback.",
    svg: icon(<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />),
  },
  {
    title: "Education for all",
    text: "Free lessons and an open community to learn from, at your own pace.",
    svg: icon(
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
        <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
      </>
    ),
  },
];

const milestones = [
  { year: "2010", text: "Started operations with a flat-fee pricing model." },
  { year: "2015", text: "Crossed one lakh active clients." },
  { year: "2018", text: "Launched our own trading platform, built in-house." },
  { year: "2021", text: "Made direct mutual funds free for everyone." },
  { year: "2024", text: "Reached more than 2 million clients." },
];

const team = [
  {
    name: "Priya Nair",
    role: "Head of Product",
    text: "Designs the tools you use every day to trade and invest.",
    img: "/media/images/team1.png",
  },
  {
    name: "Rohan Iyer",
    role: "Head of Engineering",
    text: "Keeps the platform fast and available on the busiest market days.",
    img: "/media/images/team2.png",
  },
  {
    name: "Sana Khan",
    role: "Head of Customer Care",
    text: "Leads the team that answers your questions, every day.",
    img: "/media/images/team3.png",
  },
];

function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="tv-hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h1
                className="tv-hero-title"
                style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.4rem)" }}
              >
                We pioneered low-cost investing. Now we build the technology to
                match.
              </h1>
              <p className="tv-lead mb-4">
                TradeVista exists to remove the barriers that traders and
                investors face in cost, support and technology.
              </p>
              <Link to="/signup" className="btn btn-primary btn-lg tv-btn">
                Open an account
              </Link>
            </div>
            <div className="col-lg-6">
              <img
                src="/media/images/aboutHero.png"
                alt="City skyline with a rising market chart"
                className="tv-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story + milestones */}
      <section className="tv-section">
        <div className="container">
          <div className="row g-5 align-items-stretch">
            <div className="col-lg-6">
              <h2 className="tv-h2">Our story</h2>
              <p className="tv-text">
                We started operations on 15 August 2010 with one goal: break
                the barriers that make investing expensive and confusing. The
                name TradeVista joins "trade" with "vista", a clear view of the
                market ahead.
              </p>
              <p className="tv-text">
                Today our pricing model and in-house technology have made us
                one of the largest stock brokers in India, with millions of
                clients trading every day.
              </p>
              <h3 className="mt-4 mb-2" style={{ fontSize: "1.25rem", fontWeight: 700 }}>
                Beyond broking
              </h3>
              <p className="tv-text">
                We also run free learning and community initiatives that help
                retail traders and investors make informed decisions, and our
                fintech fund backs young startups that are growing the Indian
                capital markets.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="tv-panel">
                <h3>Milestones</h3>
                <ul className="tv-timeline">
                  {milestones.map((m) => (
                    <li key={m.year}>
                      <strong>{m.year}</strong>
                      <span>{m.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="tv-section tv-section-soft">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="tv-h2">What we stand for</h2>
            <p className="tv-text mx-auto mb-0">
              Three promises guide every product we build and every price we set.
            </p>
          </div>
          <div className="row g-4">
            {values.map((v) => (
              <div className="col-md-4" key={v.title}>
                <div className="tv-value-card">
                  <div className="tv-value-icon">{v.svg}</div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* People */}
      <section className="tv-section">
        <div className="container">
          <h2 className="tv-h2 text-center mb-5">People</h2>

          <div className="tv-founder mb-4">
            <div className="tv-founder-id">
              <img
                src="/media/images/founder.png"
                alt="Aarav Mehta, Founder and CEO"
                className="tv-avatar"
                width="200"
                height="200"
              />
              <h3>Aarav Mehta</h3>
              <div className="tv-text mx-auto">Founder, CEO</div>
            </div>
            <div>
              <p className="tv-text">
                Aarav founded TradeVista in 2010 to overcome the hurdles he
                faced during a decade-long career as a trader. Today TradeVista
                has changed how people in India invest.
              </p>
              <p className="tv-text">
                He advises on market policy and still spends his mornings
                reading customer feedback.
              </p>
              <p className="tv-text mb-4">Playing basketball is his zen.</p>
              <Link to="/support" className="btn btn-outline-primary tv-btn">
                Get in touch
              </Link>
            </div>
          </div>

          <div className="row g-4">
            {team.map((p) => (
              <div className="col-md-4" key={p.name}>
                <div className="tv-person">
                  <img
                    src={p.img}
                    alt={`${p.name}, ${p.role}`}
                    className="tv-avatar"
                    width="130"
                    height="130"
                  />
                  <h3>{p.name}</h3>
                  <div className="role">{p.role}</div>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OpenAccount />
    </>
  );
}

export default AboutPage;