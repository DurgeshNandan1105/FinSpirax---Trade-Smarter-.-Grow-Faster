/* eslint-disable */
import React from "react";

import Menu from "./Menu";
import { useMarket } from "./MarketContext";

const TopBar = () => {
  const { quotes, tickDirections } = useMarket();
  const nifty = quotes["NIFTY 50"] || { price: 24180.5, percent: "+0.35%", isDown: false };
  const sensex = quotes["SENSEX"] || { price: 79850.25, percent: "+0.30%", isDown: false };

  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className={`nifty ${tickDirections["NIFTY 50"] ? `tick-${tickDirections["NIFTY 50"]}` : ""}`}>
          <p className="index">NIFTY 50</p>
          <p className={`index-points ${nifty.isDown ? "down" : "up"}`}>
            {nifty.price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className={`percent ${nifty.isDown ? "down" : "up"}`}>{nifty.percent}</p>
        </div>
        <div className={`sensex ${tickDirections["SENSEX"] ? `tick-${tickDirections["SENSEX"]}` : ""}`}>
          <p className="index">SENSEX</p>
          <p className={`index-points ${sensex.isDown ? "down" : "up"}`}>
            {sensex.price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className={`percent ${sensex.isDown ? "down" : "up"}`}>{sensex.percent}</p>
        </div>
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;
