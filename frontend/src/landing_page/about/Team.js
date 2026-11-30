/* eslint-disable */
import React, { useState } from "react";

function Team() {
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);

  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center mt-5 ">People</h1>
      </div>
      <div
        className="row p-3  text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/myimage.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
            alt="Durgesh Nandan"
          />
          <h4 className="mt-5">Durgesh Nandan</h4>
          <h6>Founder, CEO</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Durgesh Nandan founded FinSpirax with a vision to simplify the way
            people experience trading and investing through technology. Driven
            by his interest in software development and financial technology, he
            aims to build a platform that makes financial tools more accessible,
            intuitive, and user-friendly.
          </p>

          <p>
            As the creator of FinSpirax, he focuses on combining modern web
            technologies with innovative financial solutions to create a
            seamless experience for traders and investors.
          </p>

          <p>
            Building products, exploring new technologies, and turning ideas
            into real-world solutions are what keep him motivated.
          </p>

          <p>
            Connect on{" "}
            <a href="" className="text-decoration-none">
              Homepage
            </a>{" "}
            /{" "}
            <a href="" className="text-decoration-none">
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="" className="text-decoration-none">
              Twitter
            </a>{" "}
          </p>
        </div>

        <div
          className="row"
          style={{ marginTop: "100px", marginBottom: "100px" }}
        >
         
          <div className="col-4 text-center">
            <img
              src="media/images/image3.jpeg"
              style={{ borderRadius: "100%", width: "50%" }}
              alt="Disha N Halli"
            />
            <h5 className="mt-3">Disha N Halli</h5>
            <h6>CTO, Backend Lead</h6>
            <p
              style={{ cursor: "pointer", fontSize: "0.95rem" }}
              className="text-muted mt-2 d-flex align-items-center justify-content-center"
              onClick={() => setIsOpen1(!isOpen1)}
            >
              Bio
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  marginLeft: "5px",
                  transform: isOpen1 ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </p>
            {isOpen1 && (
              <p className="small text-start mt-2">
                Responsible for backend development, database management, APIs, and building the core server-side infrastructure of Finspirax.
              </p>
            )}
          </div>

         
          <div className="col-4 text-center">
            <img
              src="media/images/image4.jpg"
              style={{ borderRadius: "100%", width: "50%" }}
              alt="Ananya S Kalamdani"
            />
            <h5 className="mt-3">Ananya S Kalamdani</h5>
            <h6>Frontend Lead, UI/UX Designer</h6>
            <p
              style={{ cursor: "pointer", fontSize: "0.95rem" }}
              className="text-muted mt-2 d-flex align-items-center justify-content-center"
              onClick={() => setIsOpen2(!isOpen2)}
            >
              Bio
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  marginLeft: "5px",
                  transform: isOpen2 ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </p>
            {isOpen2 && (
              <p className="small text-start mt-2">
                Responsible for developing the frontend experience and designing an intuitive, responsive, and user-friendly interface for Finspirax.
              </p>
            )}
          </div>

        
          <div className="col-4 text-center">
            <img
              src="media/images/image2.jpeg"
              style={{ borderRadius: "100%", width: "50%" }}
              alt="Eshanvi N Samaga"
            />
            <h5 className="mt-3">Eshanvi N Samaga</h5>
            <h6>Product & Research Lead</h6>
            <p
              style={{ cursor: "pointer", fontSize: "0.95rem" }}
              className="text-muted mt-2 d-flex align-items-center justify-content-center"
              onClick={() => setIsOpen3(!isOpen3)}
            >
              Bio
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  marginLeft: "5px",
                  transform: isOpen3 ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </p>
            {isOpen3 && (
              <p className="small text-start mt-2">
               Responsible for product research, financial-market research, feature planning, and helping shape Finspirax into a useful and accessible investment platform.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;

