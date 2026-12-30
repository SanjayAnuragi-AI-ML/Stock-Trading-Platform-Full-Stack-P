import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <section className="tv-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <h2 className="tv-h2">Unbeatable pricing</h2>
            <p className="tv-text mb-3">
              We pioneered the concept of discount broking and price
              transparency in India. Flat fees and no hidden charges.
            </p>
            <Link to="/pricing" className="tv-link">See pricing</Link>
          </div>
          <div className="col-lg-7">
            <div className="row g-4">
              <div className="col-sm-6">
                <div className="tv-price-card featured">
                  <div className="tv-price">₹0</div>
                  <p>Free equity delivery and direct mutual funds</p>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="tv-price-card">
                  <div className="tv-price">₹20</div>
                  <p>Intraday and F&amp;O</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
