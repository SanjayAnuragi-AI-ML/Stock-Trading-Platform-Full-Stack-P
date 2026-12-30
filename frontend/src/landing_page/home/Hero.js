import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="tv-hero">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <h1 className="tv-hero-title">Invest in everything</h1>
            <p className="tv-lead mb-4">
              Buy stocks, derivatives and mutual funds on one platform, with
              flat fees and no hidden charges.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/signup" className="btn btn-primary btn-lg tv-btn">
                Sign up now
              </Link>
              <Link to="/product" className="btn btn-outline-primary btn-lg tv-btn">
                See our products
              </Link>
            </div>
          </div>
          <div className="col-lg-6">
            <img
              src="/media/images/homeHero.png"
              alt="TradeVista dashboard on laptop and phone"
              className="tv-hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
