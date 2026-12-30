import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="tv-footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <img src="/media/images/logo.svg" alt="TradeVista" className="tv-footer-logo" />
            <p className="tv-text mb-0">
              © 2026 TradeVista. All rights reserved.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/product">Products</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h4>Support</h4>
            <ul>
              <li><Link to="/support">Contact</Link></li>
              <li><Link to="/support">Support portal</Link></li>
              <li><Link to="/pricing">List of charges</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h4>Account</h4>
            <ul>
              <li><Link to="/signup">Open an account</Link></li>
              <li><Link to="/signup">Fund transfer</Link></li>
            </ul>
          </div>
        </div>

        <div className="tv-footer-note">
          <p className="mb-2">
            TradeVista is a demo project built for learning and is not a real
            brokerage. Nothing on this site is investment advice.
          </p>
          <p className="mb-0">
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
