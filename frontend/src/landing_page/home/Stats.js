import React from "react";
import { Link } from "react-router-dom";

function Stats() {
  return (
    <section className="tv-section tv-section-soft">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <h2 className="tv-h2 mb-5">Trust with confidence</h2>

            <div className="tv-feature">
              <h3>Customer-first always</h3>
              <p>
                That's why 1.3+ crore customers trust TradeVista with ₹3.5+
                lakh crores worth of equity investments.
              </p>
            </div>
            <div className="tv-feature">
              <h3>No spam or gimmicks</h3>
              <p>
                No gimmicks, spam, "gamification", or annoying push
                notifications. High quality apps that you use at your pace, the
                way you like.
              </p>
            </div>
            <div className="tv-feature">
              <h3>The TradeVista universe</h3>
              <p>
                Not just an app, but a whole ecosystem. Our investments in 30+
                fintech startups offer you tailored services specific to your
                needs.
              </p>
            </div>
            <div className="tv-feature">
              <h3>Do better with money</h3>
              <p>
                With smart nudges and a trading kill switch, we don't just
                facilitate transactions, but actively help you do better with
                your money.
              </p>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src="/media/images/landscape.png"
              alt="Trust with confidence"
              className="tv-art mb-4"
            />
            <div className="d-flex justify-content-center gap-4">
              <Link to="/product" className="tv-link">Explore our products</Link>
              <Link to="/product" className="tv-link">Try the demo</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
