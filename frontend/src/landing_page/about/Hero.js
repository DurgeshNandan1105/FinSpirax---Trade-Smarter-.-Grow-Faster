/* eslint-disable */
import React from "react";
function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          We pioneered the discount broking model in India.
          <br />
          Now, we are breaking ground with our technology.
        </h1>
      </div>
      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5">
          <p>
            FinSpirax was started with a simple vision — to break the barriers
            that traders and investors face when navigating the financial
            markets. We aim to make investing more accessible by combining
            affordable solutions, reliable support, and modern technology into
            one seamless platform.
          </p>

          <p>
            Our name, FinSpirax, represents our focus on finance, innovation,
            and the continuous pursuit of smarter ways to experience the
            markets. We believe that investing should be simple, transparent,
            and accessible to everyone, regardless of their experience level.
          </p>

          <p>
            Today, FinSpirax is building a powerful ecosystem designed to bring
            trading, investing, market insights, and financial tools together in
            one place. With technology at its core, our mission is to empower
            investors with the tools and information they need to make smarter
            and more confident financial decisions.
          </p>
        </div>
        <div className="col-6 p-5">
          <p>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>

          <p>
            <a href="" className="text-decoration-none">
              Rainmatter
            </a>
            , our fintech fund and incubator, has invested in several fintech
            startups with the goal of growing the Indian capital markets.
          </p>

          <p>
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our{" "}
            <a href="" className="text-decoration-none">
              blog
            </a>{" "}
            or see what the media is{" "}
            <a href="" className="text-decoration-none">
              saying about us
            </a>{" "}
            or learn more about our business and product
            <a href="" className="text-decoration-none">
              {" "}
              philosophies
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;

