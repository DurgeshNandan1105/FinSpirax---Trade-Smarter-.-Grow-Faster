/* eslint-disable */
import React, { useState, useEffect } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../apiConfig";

const Summary = () => {
  const [username, setUsername] = useState(localStorage.getItem("username") || "Trader");
  const [funds, setFunds] = useState({
    availableMargin: 25420.50,
    usedMargin: 3757.30,
    openingBalance: 20000.00,
  });
  const [holdingsCount, setHoldingsCount] = useState(13);
  const [totalInvestment, setTotalInvestment] = useState(29875.55);
  const [currentValue, setCurrentValue] = useState(31428.95);

  useEffect(() => {
    // 1. Load User
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUsername(storedUser);

    // 2. Load Funds from localStorage
    const savedFunds = localStorage.getItem("finspirax_funds");
    if (savedFunds) {
      try {
        const parsed = JSON.parse(savedFunds);
        setFunds(parsed);
      } catch (e) {}
    }

    // 3. Load live holdings count from backend
    axios
      .get(`${API_BASE_URL}/allHoldings`)
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setHoldingsCount(res.data.length);
          let inv = 0;
          let cur = 0;
          res.data.forEach((stock) => {
            inv += stock.avg * stock.qty;
            cur += stock.price * stock.qty;
          });
          setTotalInvestment(inv);
          setCurrentValue(cur);
        }
      })
      .catch((err) => {
        // use fallback initial values
      });
  }, []);

  const pnl = currentValue - totalInvestment;
  const pnlPercent = totalInvestment > 0 ? ((pnl / totalInvestment) * 100).toFixed(2) : "0.00";
  const isProfit = pnl >= 0;

  return (
    <>
      <div className="username">
        <h6>Hi, {username}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>₹{(funds.availableMargin / 1000).toFixed(2)}k</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>₹{(funds.usedMargin / 1000).toFixed(2)}k</span>{" "}
            </p>
            <p>
              Opening balance <span>₹{(funds.openingBalance / 1000).toFixed(2)}k</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdingsCount})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={isProfit ? "profit" : "loss"}>
              ₹{(pnl / 1000).toFixed(2)}k <small>{isProfit ? `+${pnlPercent}%` : `${pnlPercent}%`}</small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>₹{(currentValue / 1000).toFixed(2)}k</span>{" "}
            </p>
            <p>
              Investment <span>₹{(totalInvestment / 1000).toFixed(2)}k</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;

