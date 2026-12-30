import React from "react";
import { Link } from "react-router-dom";
import OpenAccount from "../OpenAccount";

const icon = (children) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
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

const products = [
  {
    id: "web",
    name: "TradeVista Web",
    img: "/media/images/productWeb.png",
    alt: "Trading terminal with watchlist, candlestick chart and order panel",
    text: "Our flagship trading platform, built to be fast and clean. See live prices, read advanced charts and place orders from one screen.",
    points: [
      "Live streaming prices for every watchlist",
      "Advanced charts with technical indicators",
      "One-click and basket orders",
    ],
    cta: { label: "Try the demo", to: "/signup" },
    icon: icon(
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
  {
    id: "insights",
    name: "TradeVista Insights",
    img: "/media/images/productInsights.png",
    alt: "Portfolio dashboard with allocation chart and holdings table",
    text: "The home for your account data. Understand your trades and investments with clear reports, charts and statements.",
    points: [
      "Profit and loss reports by day, month or year",
      "Holdings and asset allocation at a glance",
      "Tax statements ready in one click",
    ],
    cta: { label: "See how it works", to: "/signup" },
    icon: icon(
      <>
        <path d="M21 12A9 9 0 1 1 12 3v9z" />
        <path d="M15 3.5A9 9 0 0 1 20.5 9H15z" />
      </>
    ),
  },
  {
    id: "funds",
    name: "TradeVista Funds",
    img: "/media/images/productFunds.png",
    alt: "Mobile app showing a list of direct mutual funds",
    text: "Buy direct mutual funds online with zero commission. Units go straight to your demat account, on your Android or iOS phone.",
    points: [
      "Zero commission on direct plans",
      "Start a SIP in under a minute",
      "Every fund tracked in one place",
    ],
    cta: { label: "Start investing", to: "/signup" },
    icon: icon(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" />
      </>
    ),
  },
  {
    id: "api",
    name: "TradeVista Connect API",
    img: "/media/images/productApi.png",
    alt: "Code editor showing an API request and a JSON response",
    text: "Build your own trading tools and apps on top of our simple HTTP and JSON APIs, with live and historical market data.",
    points: [
      "Simple HTTP and JSON endpoints",
      "Live quotes and historical data",
      "Free to get started",
    ],
    cta: { label: "Read the docs", to: "/support" },
    icon: icon(<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />),
  },
  {
    id: "learn",
    name: "TradeVista Learn",
    img: "/media/images/productLearn.png",
    alt: "Mobile learning app showing a lesson and a quiz",
    text: "A mobile app that teaches the market in short lessons. Learn at your own pace, take quizzes and keep your streak going.",
    points: [
      "Bite-size lessons and quizzes",
      "Progress tracked across devices",
      "Free for everyone",
    ],
    cta: { label: "Start learning", to: "/support" },
    icon: icon(
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
        <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
      </>
    ),
  },
];

const universe = [
  { name: "FundLoop", text: "Mutual fund platform" },
  { name: "InsureNest", text: "Insurance marketplace" },
  { name: "PayBridge", text: "Payments and UPI" },
  { name: "TaxEase", text: "Tax filing made simple" },
  { name: "WealthNote", text: "Portfolio advisory" },
  { name: "AlgoLab", text: "Strategy builder" },
];

function ProductsPage() {
  return (
    <>
      {/* Intro + quick links */}
      <section className="tv-prod-hero">
        <div className="container">
          <h1 className="tv-hero-title" style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.4rem)" }}>
            Tools for every kind of investor
          </h1>
          <p className="tv-lead mx-auto mb-0">
            Trade, track, invest and learn with five products that work
            together on web, mobile and API.
          </p>
          <div className="tv-prod-nav">
            {products.map((p) => (
              <a key={p.id} href={`#${p.id}`} className="tv-prod-tile">
                <span className="tv-prod-ico">{p.icon}</span>
                {p.name.replace("TradeVista ", "")}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Product sections, alternating image side */}
      {products.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          className={`tv-prod-section ${i % 2 === 1 ? "tv-section-soft" : ""}`}
        >
          <div className="container">
            <div
              className={`row align-items-center g-5 ${
                i % 2 === 1 ? "flex-lg-row-reverse" : ""
              }`}
            >
              <div className="col-lg-6">
                <img src={p.img} alt={p.alt} className="tv-prod-img" />
              </div>
              <div className="col-lg-6">
                <div className="tv-prod-name">
                  <span className="tv-prod-ico">{p.icon}</span>
                  <h2>{p.name}</h2>
                </div>
                <p className="tv-text">{p.text}</p>
                <ul className="tv-checklist mt-3">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="tv-prod-links">
                  <Link to={p.cta.to} className="btn btn-primary tv-btn">
                    {p.cta.label}
                  </Link>
                  <Link to="/support" className="btn btn-outline-primary tv-btn">
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Universe */}
      <section className="tv-section tv-section-soft">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <h2 className="tv-h2">The TradeVista universe</h2>
              <p className="tv-text">
                Beyond our own products, we back and partner with fintech
                companies that offer extra services, all working with your
                TradeVista account.
              </p>
              <Link to="/signup" className="btn btn-primary tv-btn mt-2">
                Sign up and explore
              </Link>
            </div>
            <div className="col-lg-7">
              <div className="tv-universe-grid">
                {universe.map((u) => (
                  <div className="tv-universe-item" key={u.name}>
                    <strong>{u.name}</strong>
                    <span>{u.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <OpenAccount />
    </>
  );
}

export default ProductsPage;