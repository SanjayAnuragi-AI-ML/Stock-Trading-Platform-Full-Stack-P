import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <section className="tv-section tv-section-soft">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 text-center">
            <img
              src="/media/images/education.svg"
              alt="Free market education"
              className="img-fluid"
              style={{ maxWidth: 460 }}
            />
          </div>
          <div className="col-lg-6">
            <h2 className="tv-h2 mb-4">Free and open market education</h2>

            <div className="tv-edu-block">
              <h3>TradeVista Learn</h3>
              <p className="tv-text mb-2">
                The online stock market education book that covers everything
                from the basics to advanced trading.
              </p>
              <Link to="/support" className="tv-link">Start learning</Link>
            </div>

            <div className="tv-edu-block">
              <h3>TradeVista Community</h3>
              <p className="tv-text mb-2">
                An active trading and investment community for all your market
                related queries.
              </p>
              <Link to="/support" className="tv-link">Join the community</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
