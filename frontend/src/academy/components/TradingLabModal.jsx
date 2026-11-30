/* eslint-disable */
import React, { useState } from "react";
import confetti from "canvas-confetti";
import { X, ArrowRight, ShieldCheck, Zap, Info, Check, HelpCircle } from "lucide-react";
import { SIMULATION_STOCKS } from "../data/finspiraxCourseData";

export default function TradingLabModal({ onClose, onTradeComplete }) {
  const [selectedStock, setSelectedStock] = useState(SIMULATION_STOCKS[0]);
  const [productType, setProductType] = useState("CNC"); // CNC vs MIS
  const [orderType, setOrderType] = useState("LIMIT"); // MARKET, LIMIT, SL, GTT
  const [action, setAction] = useState("BUY"); // BUY vs SELL
  const [quantity, setQuantity] = useState(10);
  const [limitPrice, setLimitPrice] = useState(selectedStock.ltp);
  const [triggerPrice, setTriggerPrice] = useState(Math.round(selectedStock.ltp * 0.95));
  const [executedOrder, setExecutedOrder] = useState(null);

  // Update limit price when stock changes
  const handleStockChange = (stock) => {
    setSelectedStock(stock);
    setLimitPrice(stock.ltp);
    setTriggerPrice(Math.round(stock.ltp * 0.95));
  };

  const tradePrice = orderType === "MARKET" ? selectedStock.ltp : limitPrice;
  const turnover = tradePrice * quantity;

  // Margin required: CNC = 100%, MIS = 20% (5x leverage)
  const marginRequired = productType === "CNC" ? turnover : turnover * 0.2;

  // Finspirax Fee Calculation
  const brokerage = productType === "CNC" ? 0 : Math.min(20, turnover * 0.0003);
  const stt = productType === "CNC" ? turnover * 0.001 : (action === "SELL" ? turnover * 0.00025 : 0);
  const exchangeCharge = turnover * 0.0000345;
  const gst = (brokerage + exchangeCharge) * 0.18;
  const stampDuty = action === "BUY" ? turnover * 0.00015 : 0;
  const sebiCharges = turnover * 0.000001;
  const totalCharges = brokerage + stt + exchangeCharge + gst + stampDuty + sebiCharges;

  // Breakeven price per share
  const breakevenPoints = quantity > 0 ? (totalCharges / quantity) : 0;
  const breakevenPrice = action === "BUY" ? tradePrice + breakevenPoints : tradePrice - breakevenPoints;

  const handlePlaceOrder = () => {
    const order = {
      stock: selectedStock.symbol,
      action,
      productType,
      orderType,
      quantity,
      price: tradePrice,
      turnover,
      charges: totalCharges.toFixed(2),
      time: new Date().toLocaleTimeString(),
    };
    setExecutedOrder(order);
    confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
    if (onTradeComplete) onTradeComplete(order);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card trading-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-badge-row">
            <span className="unit-pill">Finspirax Trading Engine</span>
            <span className="duration-pill">⚡ Interactive Trading Lab</span>
            <span className="reward-pill">🍌 +30 FinCoins</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-scroll-body">
          <div className="trading-intro">
            <h3>Learn How Orders & Brokerage Work on Finspirax</h3>
            <p>
              Experience how orders, leverage, and regulatory taxes actually operate. See the difference between holding delivery shares for years vs day-trading with 5x leverage!
            </p>
          </div>

          {/* Stock Watchlist Chips */}
          <div className="stock-chips-row">
            {SIMULATION_STOCKS.map((stock) => (
              <button
                key={stock.symbol}
                className={`stock-chip ${selectedStock.symbol === stock.symbol ? "active" : ""}`}
                onClick={() => handleStockChange(stock)}
              >
                <span className="chip-symbol">{stock.symbol}</span>
                <span className="chip-price">₹{stock.ltp.toFixed(2)}</span>
                <span className={`chip-change ${stock.change >= 0 ? "up" : "down"}`}>
                  {stock.change >= 0 ? "+" : ""}{stock.change}%
                </span>
              </button>
            ))}
          </div>

          <div className="order-pad-grid">
            {/* Left: Interactive Order Form */}
            <div className="order-form-panel">
              <div className="action-toggle-row">
                <button
                  className={`action-btn buy ${action === "BUY" ? "active" : ""}`}
                  onClick={() => setAction("BUY")}
                >
                  BUY
                </button>
                <button
                  className={`action-btn sell ${action === "SELL" ? "active" : ""}`}
                  onClick={() => setAction("SELL")}
                >
                  SELL
                </button>
              </div>

              {/* Product Code CNC vs MIS */}
              <div className="form-group">
                <label className="form-label">
                  Product Type
                  <span className="tooltip-tag" title="CNC is zero-brokerage long term holding. MIS is 5x intraday leverage.">
                    <HelpCircle size={14} />
                  </span>
                </label>
                <div className="toggle-tabs">
                  <button
                    className={`tab-pill ${productType === "CNC" ? "active" : ""}`}
                    onClick={() => setProductType("CNC")}
                  >
                    <strong>CNC</strong> (Longterm Delivery)
                  </button>
                  <button
                    className={`tab-pill ${productType === "MIS" ? "active" : ""}`}
                    onClick={() => setProductType("MIS")}
                  >
                    <strong>MIS</strong> (Intraday 5x)
                  </button>
                </div>
              </div>

              {/* Order Type: Market vs Limit vs SL vs GTT */}
              <div className="form-group">
                <label className="form-label">Order Execution Type</label>
                <div className="order-type-chips">
                  {["MARKET", "LIMIT", "SL", "GTT"].map((type) => (
                    <button
                      key={type}
                      className={`order-chip ${orderType === type ? "active" : ""}`}
                      onClick={() => setOrderType(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity and Price Inputs */}
              <div className="input-row-grid">
                <div className="form-group">
                  <label className="form-label">Quantity (Shares)</label>
                  <input
                    type="number"
                    min="1"
                    className="form-input"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Price (₹)</label>
                  <input
                    type="number"
                    step="0.05"
                    disabled={orderType === "MARKET"}
                    className="form-input"
                    value={orderType === "MARKET" ? selectedStock.ltp : limitPrice}
                    onChange={(e) => setLimitPrice(parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>

              {(orderType === "SL" || orderType === "GTT") && (
                <div className="form-group">
                  <label className="form-label">
                    Trigger Price (₹) - {orderType === "GTT" ? "1-Year Cloud Trigger" : "Stop-Loss Trigger"}
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    className="form-input"
                    value={triggerPrice}
                    onChange={(e) => setTriggerPrice(parseFloat(e.target.value) || 0)}
                  />
                </div>
              )}

              {/* Live Margin Required */}
              <div className="margin-summary-box">
                <div>
                  <span className="muted-text">Margin Required:</span>
                  <strong className="margin-amount">₹{marginRequired.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong>
                </div>
                <div className="product-badge-note">
                  {productType === "CNC" ? "100% Upfront (No Auto Square-Off)" : "20% Margin (5x Leverage Active)"}
                </div>
              </div>

              <button className="btn-3d btn-primary btn-full-width" onClick={handlePlaceOrder}>
                {action} {quantity} {selectedStock.symbol} via Finspirax
              </button>
            </div>

            {/* Right: Real-time Charges & Educational Breakdown */}
            <div className="charges-panel">
              <div className="panel-title">
                <ShieldCheck size={18} className="shield-icon" />
                <h4>Finspirax Tax & Charges Breakdown</h4>
              </div>

              <div className="charges-table">
                <div className="charge-row">
                  <span>Finspirax Brokerage</span>
                  <strong className={brokerage === 0 ? "free-text" : ""}>
                    {brokerage === 0 ? "₹0 (FREE Delivery)" : `₹${brokerage.toFixed(2)}`}
                  </strong>
                </div>
                <div className="charge-row">
                  <span>Securities Transaction Tax (STT)</span>
                  <span>₹{stt.toFixed(2)}</span>
                </div>
                <div className="charge-row">
                  <span>Exchange Turnover Fee (NSE/BSE)</span>
                  <span>₹{exchangeCharge.toFixed(2)}</span>
                </div>
                <div className="charge-row">
                  <span>GST (18% on Brokerage + Turnover)</span>
                  <span>₹{gst.toFixed(2)}</span>
                </div>
                <div className="charge-row">
                  <span>Stamp Duty (State Levy)</span>
                  <span>₹{stampDuty.toFixed(2)}</span>
                </div>
                <div className="charge-row">
                  <span>SEBI Turnover Charge</span>
                  <span>₹{sebiCharges.toFixed(2)}</span>
                </div>
                <div className="charge-row total-row">
                  <strong>Total Taxes & Fees</strong>
                  <strong className="total-fee">₹{totalCharges.toFixed(2)}</strong>
                </div>
              </div>

              {/* Breakeven Analysis */}
              <div className="breakeven-card">
                <div className="breakeven-header">
                  <Zap size={16} />
                  <span>Breakeven Price</span>
                </div>
                <div className="breakeven-numbers">
                  <strong>₹{breakevenPrice.toFixed(2)}</strong>
                  <span className="diff-badge">+{breakevenPoints.toFixed(2)} pts move needed</span>
                </div>
                <p className="breakeven-explainer">
                  The stock must move {breakevenPoints.toFixed(2)} rupees just to cover government levies and exchange fees!
                </p>
              </div>

              {/* Product Type Explanation Card */}
              <div className="concept-callout">
                <div className="concept-callout-header">
                  <Info size={16} />
                  <strong>Did you know?</strong>
                </div>
                {productType === "CNC" ? (
                  <p>
                    <strong>CNC (Cash 'N' Carry):</strong> Finspirax charges <strong>₹0 brokerage</strong> when you buy stocks for investment. Your shares settle safely into your electronic CDSL Demat account on the next business day (T+1).
                  </p>
                ) : (
                  <p>
                    <strong>MIS (Margin Intraday Square-off):</strong> You get 5x purchasing power, but your trade MUST be closed by 3:15 PM today. If you forget, Finspirax RMS automatically squares off your position!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Success Toast / Execution Modal */}
          {executedOrder && (
            <div className="order-success-banner">
              <div className="success-icon-col">
                <Check size={24} />
              </div>
              <div>
                <strong>Simulated Order Filled Successfully!</strong>
                <p>
                  {executedOrder.action} {executedOrder.quantity} shares of {executedOrder.stock} at ₹{executedOrder.price.toFixed(2)} via {executedOrder.productType} ({executedOrder.orderType}). Total fee: ₹{executedOrder.charges}.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

