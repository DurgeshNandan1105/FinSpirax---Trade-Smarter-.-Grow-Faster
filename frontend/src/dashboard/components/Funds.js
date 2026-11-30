/* eslint-disable */
import React, { useState, useEffect } from "react";

const initialFundsState = {
  availableMargin: 25420.50,
  usedMargin: 3757.30,
  availableCash: 21663.20,
  openingBalance: 20000.00,
  payin: 5420.50,
  span: 0.00,
  deliveryMargin: 0.00,
  exposure: 0.00,
  optionsPremium: 0.00,
  collateralLiquid: 0.00,
  collateralEquity: 0.00,
  totalCollateral: 0.00,
};

const initialTransactions = [
  {
    id: "TXN-90284",
    date: "Today, 10:15 AM",
    type: "Deposit",
    mode: "UPI (Google Pay)",
    status: "Completed",
    amount: 5000.00,
    isCredit: true,
  },
  {
    id: "TXN-88123",
    date: "Yesterday, 03:40 PM",
    type: "Withdrawal",
    mode: "HDFC Bank (IMPS)",
    status: "Completed",
    amount: 2000.00,
    isCredit: false,
  },
  {
    id: "TXN-85401",
    date: "28 Nov 2026",
    type: "Deposit",
    mode: "Net Banking (SBI)",
    status: "Completed",
    amount: 10000.00,
    isCredit: true,
  },
];

const Funds = () => {
  const [funds, setFunds] = useState(() => {
    const saved = localStorage.getItem("finspirax_funds");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return initialFundsState;
  });

  const [transactions, setTransactions] = useState(() => {
    const savedTxns = localStorage.getItem("finspirax_transactions");
    if (savedTxns) {
      try {
        return JSON.parse(savedTxns);
      } catch (e) {}
    }
    return initialTransactions;
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);

  const [depositAmount, setDepositAmount] = useState(5000);
  const [depositMethod, setDepositMethod] = useState("UPI");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [commodityActive, setCommodityActive] = useState(false);
  const [notification, setNotification] = useState("");

  useEffect(() => {
    localStorage.setItem("finspirax_funds", JSON.stringify(funds));
  }, [funds]);

  useEffect(() => {
    localStorage.setItem("finspirax_transactions", JSON.stringify(transactions));
  }, [transactions]);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 4000);
  };

  // Add Funds Handler
  const handleAddFunds = (e) => {
    e.preventDefault();
    const amt = parseFloat(depositAmount);
    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    const updatedFunds = {
      ...funds,
      availableMargin: funds.availableMargin + amt,
      availableCash: funds.availableCash + amt,
      payin: funds.payin + amt,
    };

    const newTxn = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      date: "Just now",
      type: "Deposit",
      mode: `${depositMethod} Instant`,
      status: "Completed",
      amount: amt,
      isCredit: true,
    };

    setFunds(updatedFunds);
    setTransactions([newTxn, ...transactions]);
    setIsAddModalOpen(false);
    showNotification(`Successfully added ₹${amt.toLocaleString("en-IN")} via ${depositMethod}!`);
  };

  // Withdraw Funds Handler
  const handleWithdrawFunds = (e) => {
    e.preventDefault();
    const amt = parseFloat(withdrawAmount);
    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    if (amt > funds.availableCash) {
      alert(`Amount exceeds available cash of ₹${funds.availableCash.toLocaleString("en-IN")}`);
      return;
    }

    const updatedFunds = {
      ...funds,
      availableMargin: funds.availableMargin - amt,
      availableCash: funds.availableCash - amt,
    };

    const newTxn = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      date: "Just now",
      type: "Withdrawal",
      mode: "HDFC Bank (IMPS)",
      status: "Completed",
      amount: amt,
      isCredit: false,
    };

    setFunds(updatedFunds);
    setTransactions([newTxn, ...transactions]);
    setIsWithdrawModalOpen(false);
    setWithdrawAmount("");
    showNotification(`Withdrawal of ₹${amt.toLocaleString("en-IN")} initiated to your linked bank account.`);
  };

  return (
    <>
      {notification && (
        <div
          style={{
            backgroundColor: "#e6f9ed",
            color: "#155724",
            padding: "12px 20px",
            borderRadius: "6px",
            border: "1px solid #c3e6cb",
            marginBottom: "16px",
            fontSize: "14px",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span>✓ {notification}</span>
          <span style={{ cursor: "pointer" }} onClick={() => setNotification("")}>✕</span>
        </div>
      )}

      {/* Action Header */}
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI & Net Banking</p>
        <button
          className="btn btn-green"
          style={{ border: "none", cursor: "pointer", fontWeight: "600" }}
          onClick={() => setIsAddModalOpen(true)}
        >
          + Add funds
        </button>
        <button
          className="btn btn-blue"
          style={{ border: "none", cursor: "pointer", fontWeight: "600", marginLeft: "10px" }}
          onClick={() => setIsWithdrawModalOpen(true)}
        >
          Withdraw
        </button>
      </div>

      <div className="row">
        {/* Equity Column */}
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">₹{funds.availableMargin.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">₹{funds.usedMargin.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">₹{funds.availableCash.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>₹{funds.openingBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>₹{funds.payin.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>₹{funds.span.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>₹{funds.deliveryMargin.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>₹{funds.exposure.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>₹{funds.optionsPremium.toFixed(2)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>₹{funds.collateralLiquid.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>₹{funds.collateralEquity.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>₹{funds.totalCollateral.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Commodity Column */}
        <div className="col">
          <span>
            <p>Commodity</p>
          </span>

          <div className="commodity">
            {commodityActive ? (
              <div style={{ textAlign: "center", padding: "20px" }}>
                <span style={{ color: "#28a745", fontSize: "28px" }}>✓</span>
                <h4 style={{ margin: "10px 0", color: "#333" }}>Commodity Trading Active</h4>
                <p style={{ color: "#666", fontSize: "13px" }}>
                  MCX segment linked with unified margin account.
                </p>
                <div style={{ background: "#f8f9fa", padding: "10px", borderRadius: "6px", marginTop: "12px" }}>
                  <small style={{ color: "#888" }}>Commodity Margin: ₹{funds.availableMargin.toLocaleString("en-IN")}</small>
                </div>
              </div>
            ) : (
              <>
                <p>You don't have a commodity account</p>
                <button
                  className="btn btn-blue"
                  style={{ border: "none", cursor: "pointer", fontWeight: "600" }}
                  onClick={() => {
                    setCommodityActive(true);
                    showNotification("Commodity trading account activated successfully!");
                  }}
                >
                  Activate Commodity Segment
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Real Live Transaction History Ledger */}
      <div style={{ marginTop: "40px", background: "#ffffff", padding: "24px", borderRadius: "8px", border: "1px solid #e0e0e0" }}>
        <h4 style={{ fontSize: "16px", color: "#333", fontWeight: "600", marginBottom: "16px" }}>
          Recent Fund Statement & Transfer History
        </h4>

        <div className="order-table">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #e0e0e0", textAlign: "left", color: "#888" }}>
                <th style={{ padding: "10px 12px" }}>Transaction ID</th>
                <th style={{ padding: "10px 12px" }}>Date & Time</th>
                <th style={{ padding: "10px 12px" }}>Type</th>
                <th style={{ padding: "10px 12px" }}>Payment Mode</th>
                <th style={{ padding: "10px 12px" }}>Status</th>
                <th style={{ padding: "10px 12px", textAlign: "right" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #f2f2f2" }}>
                  <td style={{ padding: "12px", fontWeight: "500", color: "#444" }}>{txn.id}</td>
                  <td style={{ padding: "12px", color: "#666" }}>{txn.date}</td>
                  <td style={{ padding: "12px" }}>
                    <span
                      style={{
                        padding: "3px 8px",
                        borderRadius: "12px",
                        fontSize: "11px",
                        fontWeight: "500",
                        backgroundColor: txn.isCredit ? "#e6f9ed" : "#fff0f0",
                        color: txn.isCredit ? "#28a745" : "#dc3545",
                      }}
                    >
                      {txn.type}
                    </span>
                  </td>
                  <td style={{ padding: "12px", color: "#666" }}>{txn.mode}</td>
                  <td style={{ padding: "12px" }}>
                    <span style={{ color: "#28a745", fontWeight: "500" }}>● {txn.status}</span>
                  </td>
                  <td
                    style={{
                      padding: "12px",
                      textAlign: "right",
                      fontWeight: "600",
                      color: txn.isCredit ? "#28a745" : "#dc3545",
                    }}
                  >
                    {txn.isCredit ? "+" : "-"}₹{txn.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD FUNDS MODAL */}
      {isAddModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1100,
          }}
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            style={{
              background: "#ffffff",
              padding: "30px",
              borderRadius: "12px",
              maxWidth: "450px",
              width: "90%",
              boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ margin: 0, fontSize: "18px", color: "#333", fontWeight: "600" }}>Add Funds to Trading Account</h3>
              <button
                style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#888" }}
                onClick={() => setIsAddModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddFunds}>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "13px", color: "#666", marginBottom: "6px" }}>
                  Deposit Amount (₹)
                </label>
                <input
                  type="number"
                  min="100"
                  step="100"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    fontSize: "18px",
                    fontWeight: "600",
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    boxSizing: "border-box",
                  }}
                  required
                />
              </div>

              {/* Quick Select Buttons */}
              <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
                {[1000, 5000, 10000, 25000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDepositAmount(preset)}
                    style={{
                      padding: "6px 12px",
                      background: depositAmount === preset ? "#e8f0fe" : "#f1f3f4",
                      border: depositAmount === preset ? "1px solid #4184f3" : "1px solid #e0e0e0",
                      borderRadius: "16px",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontWeight: "500",
                      color: depositAmount === preset ? "#1a73e8" : "#444",
                    }}
                  >
                    +₹{preset.toLocaleString()}
                  </button>
                ))}
              </div>

              {/* Payment Mode */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{ display: "block", fontSize: "13px", color: "#666", marginBottom: "8px" }}>
                  Payment Method
                </label>
                <div style={{ display: "flex", gap: "10px" }}>
                  {["UPI", "Net Banking", "Instant Transfer"].map((method) => (
                    <label
                      key={method}
                      style={{
                        flex: 1,
                        padding: "10px",
                        textAlign: "center",
                        border: depositMethod === method ? "2px solid #28a745" : "1px solid #ddd",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontWeight: depositMethod === method ? "600" : "normal",
                        backgroundColor: depositMethod === method ? "#f4fdf7" : "#ffffff",
                      }}
                    >
                      <input
                        type="radio"
                        name="payMethod"
                        value={method}
                        checked={depositMethod === method}
                        onChange={() => setDepositMethod(method)}
                        style={{ display: "none" }}
                      />
                      {method}
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "#28a745",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "15px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Deposit ₹{parseFloat(depositAmount || 0).toLocaleString("en-IN")} Instantly
              </button>
            </form>
          </div>
        </div>
      )}

      {/* WITHDRAW FUNDS MODAL */}
      {isWithdrawModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1100,
          }}
          onClick={() => setIsWithdrawModalOpen(false)}
        >
          <div
            style={{
              background: "#ffffff",
              padding: "30px",
              borderRadius: "12px",
              maxWidth: "450px",
              width: "90%",
              boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ margin: 0, fontSize: "18px", color: "#333", fontWeight: "600" }}>Withdraw to Bank Account</h3>
              <button
                style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#888" }}
                onClick={() => setIsWithdrawModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleWithdrawFunds}>
              <div style={{ background: "#f8f9fa", padding: "12px", borderRadius: "6px", marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "#666" }}>Withdrawable balance:</span>
                  <strong style={{ color: "#28a745" }}>₹{funds.availableCash.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</strong>
                </div>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "13px", color: "#666", marginBottom: "6px" }}>
                  Withdrawal Amount (₹)
                </label>
                <input
                  type="number"
                  min="100"
                  max={funds.availableCash}
                  placeholder={`Max ₹${funds.availableCash.toFixed(2)}`}
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    fontSize: "18px",
                    fontWeight: "600",
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    boxSizing: "border-box",
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "13px", color: "#666", marginBottom: "6px" }}>
                  Linked Bank Account
                </label>
                <div style={{ padding: "10px 14px", border: "1px solid #e0e0e0", borderRadius: "6px", fontSize: "13px", backgroundColor: "#fafafa" }}>
                  <strong>HDFC Bank</strong> — A/C No. ••••••••4821 (Primary Verified)
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "#4184f3",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "15px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Submit Withdrawal Request
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Funds;

