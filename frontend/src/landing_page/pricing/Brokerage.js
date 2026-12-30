import React, { useState } from "react";

/* Rates used by the calculator. These are approximate, for illustration.
   Edit them here if you want to match current exchange/government rates. */
const RATES = {
  delivery: {
    label: "Equity delivery",
    perOrder: 0, // flat brokerage cap per order
    pct: 0, // brokerage as a fraction of order value
    sttBuy: 0.001,
    sttSell: 0.001,
    stamp: 0.00015, // on buy side
  },
  intraday: {
    label: "Equity intraday",
    perOrder: 20,
    pct: 0.0003,
    sttBuy: 0,
    sttSell: 0.00025,
    stamp: 0.00003,
  },
};
const TXN_CHARGE = 0.0000297; // exchange transaction charge on turnover
const SEBI_CHARGE = 10 / 10000000; // Rs 10 per crore
const GST = 0.18; // on brokerage + transaction + SEBI charges

const inr = (n) =>
  "₹" +
  Math.abs(n).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const signedInr = (n) => (n < 0 ? "-" : "") + inr(n);

function calculate(segment, qty, buy, sell) {
  const r = RATES[segment];
  const buyValue = qty * buy;
  const sellValue = qty * sell;
  const turnover = buyValue + sellValue;

  const orderBrokerage = (value) =>
    value > 0 && r.perOrder > 0 ? Math.min(r.perOrder, value * r.pct) : 0;

  const brokerage = orderBrokerage(buyValue) + orderBrokerage(sellValue);
  const stt = buyValue * r.sttBuy + sellValue * r.sttSell;
  const txn = turnover * TXN_CHARGE;
  const sebi = turnover * SEBI_CHARGE;
  const stamp = buyValue * r.stamp;
  const gst = (brokerage + txn + sebi) * GST;
  const total = brokerage + stt + txn + sebi + stamp + gst;
  const gross = sellValue - buyValue;

  return {
    brokerage,
    stt,
    txn,
    sebi,
    stamp,
    gst,
    total,
    gross,
    net: gross - total,
    breakeven: qty > 0 ? total / qty : 0,
  };
}

const otherCharges = [
  ["Digital contract notes", "Sent to you by e-mail at no charge."],
  [
    "Physical contract notes",
    "₹20 per contract note, if required. Courier charges apply.",
  ],
  [
    "Call & Trade and RMS auto-squareoff",
    "Additional charge of ₹50 + GST per order.",
  ],
  [
    "NRI account (non-PIS)",
    "0.5% or ₹100 per executed order for equity, whichever is lower.",
  ],
  [
    "NRI account (PIS)",
    "0.5% or ₹200 per executed order for equity, whichever is lower.",
  ],
  [
    "Account in debit balance",
    "₹40 per executed order instead of ₹20 per executed order.",
  ],
];

function Brokerage() {
  const [segment, setSegment] = useState("delivery");
  const [qty, setQty] = useState("100");
  const [buy, setBuy] = useState("500");
  const [sell, setSell] = useState("510");

  const c = calculate(
    segment,
    Math.max(Number(qty) || 0, 0),
    Math.max(Number(buy) || 0, 0),
    Math.max(Number(sell) || 0, 0)
  );

  const rows = [
    ["Brokerage", c.brokerage],
    ["STT (securities transaction tax)", c.stt],
    ["Exchange transaction charges", c.txn],
    ["SEBI charges", c.sebi],
    ["Stamp duty", c.stamp],
    ["GST", c.gst],
  ];

  return (
    <>
      {/* Calculator */}
      <section className="tv-section" id="calculator" style={{ scrollMarginTop: 80 }}>
        <div className="container">
          <h2 className="tv-h2 mb-1">Brokerage calculator</h2>
          <p className="tv-text mb-4">
            Enter a trade to see what it would cost. Figures are estimates for
            illustration.
          </p>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="tv-form-card h-100">
                <label>Segment</label>
                <div className="tv-seg mb-3" role="group" aria-label="Segment">
                  {Object.keys(RATES).map((key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={segment === key}
                      onClick={() => setSegment(key)}
                    >
                      {RATES[key].label}
                    </button>
                  ))}
                </div>

                <div className="row g-3">
                  <div className="col-12">
                    <label htmlFor="tv-qty">Quantity</label>
                    <input
                      id="tv-qty"
                      type="number"
                      min="0"
                      inputMode="numeric"
                      className="form-control"
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                    />
                  </div>
                  <div className="col-sm-6">
                    <label htmlFor="tv-buy">Buy price (₹)</label>
                    <input
                      id="tv-buy"
                      type="number"
                      min="0"
                      step="0.05"
                      inputMode="decimal"
                      className="form-control"
                      value={buy}
                      onChange={(e) => setBuy(e.target.value)}
                    />
                  </div>
                  <div className="col-sm-6">
                    <label htmlFor="tv-sell">Sell price (₹)</label>
                    <input
                      id="tv-sell"
                      type="number"
                      min="0"
                      step="0.05"
                      inputMode="decimal"
                      className="form-control"
                      value={sell}
                      onChange={(e) => setSell(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="tv-panel">
                <h3>Charges on this trade</h3>
                {rows.map(([label, value]) => (
                  <div className="tv-result-row" key={label}>
                    <span>{label}</span>
                    <strong>{inr(value)}</strong>
                  </div>
                ))}
                <div className="tv-result-row total">
                  <span>Total charges</span>
                  <strong>{inr(c.total)}</strong>
                </div>
                <div className="tv-result-row">
                  <span>Gross P&amp;L</span>
                  <strong className={c.gross < 0 ? "tv-neg" : "tv-pos"}>
                    {signedInr(c.gross)}
                  </strong>
                </div>
                <div className="tv-result-row">
                  <span>Net P&amp;L after charges</span>
                  <strong className={c.net < 0 ? "tv-neg" : "tv-pos"}>
                    {signedInr(c.net)}
                  </strong>
                </div>
                <div className="tv-result-row">
                  <span>Break-even per share</span>
                  <strong>{inr(c.breakeven)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other charges */}
      <section className="tv-section tv-section-soft" id="charges">
        <div className="container">
          <h2 className="tv-h2 mb-4">Other charges</h2>
          <div className="tv-form-card p-0 overflow-hidden">
            <div className="table-responsive">
              <table className="table tv-charges mb-0">
                <tbody>
                  {otherCharges.map(([name, detail]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      <td>{detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Brokerage;
