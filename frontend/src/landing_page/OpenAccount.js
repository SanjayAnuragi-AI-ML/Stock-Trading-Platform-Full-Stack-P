import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <section className="tv-section pb-0">
      <div className="container">
        <div className="tv-cta">
          <h2>Open a TradeVista account</h2>
          <p>
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday
            and F&amp;O trades.
          </p>
          <Link to="/signup" className="btn btn-light btn-lg tv-btn">
            Sign up now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default OpenAccount;
