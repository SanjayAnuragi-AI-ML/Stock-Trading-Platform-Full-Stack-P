import React from "react";

function Awards() {
  return (
    <section className="tv-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 text-center">
            <img
              src="/media/images/ellipse.png"
              alt="Largest stock broker"
              className="img-fluid"
              style={{ maxWidth: 480 }}
            />
          </div>
          <div className="col-lg-6">
            <h2 className="tv-h2">Largest stock broker in India</h2>
            <p className="tv-text mb-4">
              2+ million TradeVista clients contribute to over 15% of all
              retail order volumes in India daily by trading and investing in:
            </p>
            <div className="row">
              <div className="col-sm-6">
                <ul className="tv-checklist">
                  <li>Futures and Options</li>
                  <li>Commodity derivatives</li>
                  <li>Currency derivatives</li>
                </ul>
              </div>
              <div className="col-sm-6">
                <ul className="tv-checklist">
                  <li>Stocks &amp; IPOs</li>
                  <li>Direct mutual funds</li>
                  <li>Bonds and Govt. Securities</li>
                </ul>
              </div>
            </div>
            <div className="tv-press">
              <small>As seen in</small>
              <span>MarketDaily</span>
              <span>FinTimes</span>
              <span>MoneyWise</span>
              <span>InvestToday</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Awards;
