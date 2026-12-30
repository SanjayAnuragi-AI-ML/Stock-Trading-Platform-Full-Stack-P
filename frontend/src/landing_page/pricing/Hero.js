import React from "react";

const icon = (children, size = 26) => (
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

const plans = [
  {
    title: "Free equity delivery",
    price: "₹0",
    unit: "brokerage",
    text: "All equity delivery investments on NSE and BSE are absolutely free.",
    points: ["No brokerage on buy or sell", "NSE and BSE stocks", "Hold for as long as you like"],
    icon: icon(
      <>
        <path d="M20 12v8H4v-8" />
        <path d="M2 7h20v5H2z" />
        <path d="M12 22V7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </>
    ),
  },
  {
    title: "Intraday and F&O trades",
    price: "₹20",
    unit: "per executed order",
    text: "Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency and commodity. F&O trades are a flat ₹20.",
    points: ["Equity, currency and commodity", "Same price on every order", "Never more than ₹20"],
    featured: true,
    icon: icon(
      <>
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 3 3 5-6" />
      </>
    ),
  },
  {
    title: "Free direct mutual funds",
    price: "₹0",
    unit: "commission and DP charges",
    text: "All direct mutual fund investments are absolutely free, with no commission and no DP charges.",
    points: ["Direct plans only", "Start a SIP in a minute", "More of your return stays with you"],
    icon: icon(
      <>
        <path d="M21 12A9 9 0 1 1 12 3v9z" />
        <path d="M15 3.5A9 9 0 0 1 20.5 9H15z" />
      </>
    ),
  },
];

function Hero() {
  return (
    <>
      <section className="tv-pricing-hero">
        <div className="container">
          <h1>Simple pricing, no surprises</h1>
          <p className="tv-lead mx-auto">
            Free equity investments and a flat ₹20 on intraday and F&amp;O
            trades.
          </p>
          <a href="#calculator" className="tv-link">
            See how charges add up &darr;
          </a>
        </div>
      </section>

      <section className="tv-section pt-4">
        <div className="container">
          <div className="row g-4">
            {plans.map((p) => (
              <div className="col-md-6 col-lg-4" key={p.title}>
                <div className={`tv-price-card${p.featured ? " featured" : ""}`}>
                  {p.featured && <span className="tv-badge">Most used</span>}
                  <span className="tv-prod-ico">{p.icon}</span>
                  <h3>{p.title}</h3>
                  <div className="tv-price">{p.price}</div>
                  <div className="tv-price-unit">{p.unit}</div>
                  <p>{p.text}</p>
                  <ul className="tv-checklist">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
