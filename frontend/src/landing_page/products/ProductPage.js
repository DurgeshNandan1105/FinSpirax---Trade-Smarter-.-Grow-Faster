/* eslint-disable */
import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
  const currentPort = window.location.port;
  const targetPort = currentPort === "3000" ? "3001" : "3000";
  const dashboardBase = `${window.location.protocol}//${window.location.hostname}:${targetPort}`;

  return (
    <>
      <Hero />
      <LeftSection
        imageURL="media/images/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo={dashboardBase}
        learnMore={dashboardBase}
        googlePlay="#kite-mobile"
        appStore="#kite-ios"
      />

      <RightSection
        imageURL="media/images/console.png"
        productName="Console"
        productDesription="The central dashboard for your Finspirax account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore={`${dashboardBase}/orders`}
      />

      <LeftSection
        imageURL="media/images/coin.png"
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        Coin={`${dashboardBase}/holdings`}
        googlePlay="#coin-mobile"
        appStore="#coin-ios"
      />

      <RightSection
        imageURL="media/images/kiteconnect.png"
        productName="Kite Connect API"
        productDesription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnMore={`${dashboardBase}/apps`}
      />

      <LeftSection
        imageURL="media/images/academy.png"
        productName="Finspirax Academy – Stock Market Learning"
        productDescription="Learn stock market fundamentals, investing strategies, technical analysis, and risk management through simple lessons and practical examples. Build your financial knowledge at your own pace and make more informed investment decisions."
        tryDemo="http://localhost:5173"
        learnMore="http://localhost:5173"
        googlePlay="#academy-mobile"
        appStore="#academy-ios"
      />
      <p className="text-center mt-5 mb-5">
        Want to know more about our technology stack? Check out the
        <a href="#about" onClick={(e) => { e.preventDefault(); window.location.href = "/about"; }} style={{ textDecoration: "none" }}> Finspirax.tech</a> blog.
      </p>
      <Universe />
    </>
  );
}

export default ProductPage;

