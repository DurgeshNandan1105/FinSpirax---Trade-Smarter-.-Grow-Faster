/* eslint-disable */
import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  const currentPort = window.location.port;
  const targetPort = currentPort === "3000" ? "3001" : "3000";
  const dashboardApps = `${window.location.protocol}//${window.location.hostname}:${targetPort}/apps`;

  return (
    <div className="container mt-8">
      <div className="row text-center">
        <h1>The Finspirax Universe</h1>
        <p className="mt-3 text-muted">
          Extend your trading and investment experience even further with our
          seamlessly integrated internal platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <a href={dashboardApps} style={{ textDecoration: "none", color: "inherit" }}>
            <img src="media/images/fund.png" alt="Fund" style={{ width: "180px", cursor: "pointer" }} />
            <p className="text-small text-muted mt-3">
              Our asset management venture that is creating simple and transparent
              index funds to help you save for your goals.
            </p>
          </a>
        </div>

        <div className="col-4 p-3 mt-5">
          <a href={dashboardApps} style={{ textDecoration: "none", color: "inherit" }}>
            <img
              src="media/images/sensibullLogo.svg"
              alt="Sensibull"
              style={{ width: "200px", cursor: "pointer" }}
            />
            <p className="text-small text-muted mt-4">
              Options trading platform that lets you create strategies, analyze
              positions, and examine data points like open interest, FII/DII, and
              more.
            </p>
          </a>
        </div>

        <div className="col-4 p-3 mt-5">
          <a href={dashboardApps} style={{ textDecoration: "none", color: "inherit" }}>
            <img src="media/images/tijori.svg" alt="Tijori" style={{ width: "120px", cursor: "pointer" }} />
            <p className="text-small text-muted mt-3">
              Investment research platform that offers detailed insights on
              stocks, sectors, supply chains, and more.
            </p>
          </a>
        </div>

        <div className="col-4 p-3 mt-5">
          <a href={dashboardApps} style={{ textDecoration: "none", color: "inherit" }}>
            <img src="media/images/streakLogo.png" alt="Streak" style={{ width: "180px", cursor: "pointer" }} />
            <p className="text-small text-muted mt-3">
              Systematic trading platform that allows you to create and backtest
              strategies without coding.
            </p>
          </a>
        </div>

        <div className="col-4 p-3 mt-5">
          <a href={dashboardApps} style={{ textDecoration: "none", color: "inherit" }}>
            <img
              src="media/images/smallcaseLogo.png"
              alt="Smallcase"
              style={{ width: "200px", cursor: "pointer" }}
            />
            <p className="text-small text-muted mt-3">
              Thematic investing platform that helps you invest in diversified
              baskets of stocks on ETFs.
            </p>
          </a>
        </div>

        <div className="col-4 p-3 mt-5">
          <Link to="/support" style={{ textDecoration: "none", color: "inherit" }}>
            <img
              src="media/images/dittoLogo (1).png"
              alt="Ditto"
              style={{ width: "120px", cursor: "pointer" }}
            />
            <p className="text-small text-muted mt-3">
              Personalized advice on life and health insurance. No spam and no
              mis-selling.
            </p>
          </Link>
        </div>

        <a
          href={dashboardApps}
          className="p-2 btn btn-primary fs-5 mb-5 mt-3 text-decoration-none d-inline-block"
          style={{ width: "20%", minWidth: "180px", margin: "0 auto" }}
        >
          Explore All Apps
        </a>
      </div>
    </div>
  );
}

export default Universe;

