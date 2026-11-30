/* eslint-disable */
import React from "react";

export default function Footer({ onNavigate }) {
  return (
    <footer className="official-finspirax-footer">
      <div className="footer-container">
        {/* Top 5-Column Grid */}
        <div className="footer-main-columns">
          {/* Column 1: Brand & Social & App Badges */}
          <div className="footer-col-brand">
            <img
              src="/finspirax-academy-logo.png"
              alt="Finspirax Academy — Think Bigger. Grow Faster."
              className="footer-brand-logo-img"
            />
            <p className="footer-copyright-text">
              © 2026, FINSPIRAX Broking Ltd. <br />
              All rights reserved.
            </p>

            {/* Social Media Links - 2 Rows as in reference image */}
            <div className="footer-social-container">
              <div className="footer-social-row">
                <a href="#twitter" aria-label="X (Twitter)" className="social-icon-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="#facebook" aria-label="Facebook" className="social-icon-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#instagram" aria-label="Instagram" className="social-icon-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="#linkedin" aria-label="LinkedIn" className="social-icon-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
              <div className="footer-social-row footer-social-row-second">
                <a href="#youtube" aria-label="YouTube" className="social-icon-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <a href="#whatsapp" aria-label="WhatsApp" className="social-icon-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </a>
                <a href="#telegram" aria-label="Telegram" className="social-icon-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* App Badges */}
            <div className="footer-app-badges-row">
              <a href="#playstore" className="store-badge-card" aria-label="Google Play">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186c-.368-.328-.59-.806-.59-1.34V3.154c0-.534.222-1.012.59-1.34zm11.3 9.071l2.42-2.42-12.28-7.06 9.86 9.48zm0 2.23l-9.86 9.48 12.28-7.06-2.42-2.42zm1.18-1.115l3.29 1.89c.92.53.92 1.39 0 1.92l-3.29 1.89-2.03-2.03 2.03-2.03z"/>
                </svg>
                <div className="store-badge-text-box">
                  <span className="store-badge-sub">GET IT ON</span>
                  <strong className="store-badge-title">Google Play</strong>
                </div>
              </a>
              <a href="#appstore" className="store-badge-card" aria-label="App Store">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.77 1.06-1.85.94-2.93-.91.04-2.02.61-2.67 1.37-.58.67-1.09 1.76-.95 2.81 1.02.08 2.05-.48 2.68-1.25z"/>
                </svg>
                <div className="store-badge-text-box">
                  <span className="store-badge-sub">Download on the</span>
                  <strong className="store-badge-title">App Store</strong>
                </div>
              </a>
            </div>
          </div>

          {/* Column 2: Account */}
          <div className="footer-nav-col">
            <h4 className="footer-nav-heading">Account</h4>
            <ul className="footer-nav-list">
              <li><a href="#open-demat">Open demat account</a></li>
              <li><a href="#minor-demat">Minor demat account</a></li>
              <li><a href="#nri-demat">NRI demat account</a></li>
              <li><a href="#huf-demat">HUF demat account</a></li>
              <li><a href="#commodity">Commodity</a></li>
              <li><a href="#demat">Dematerialisation</a></li>
              <li><a href="#fund-transfer">Fund transfer</a></li>
              <li><a href="#mtf">MTF</a></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="footer-nav-col">
            <h4 className="footer-nav-heading">Support</h4>
            <ul className="footer-nav-list">
              <li><a href="#contact">Contact us</a></li>
              <li><a href="#support-portal">Support portal</a></li>
              <li><a href="#file-complaint">How to file a complaint?</a></li>
              <li><a href="#complaints-status">Status of your complaints</a></li>
              <li><a href="#bulletin">Bulletin</a></li>
              <li><a href="#circular">Circular</a></li>
              <li><a href="#f-connect">F-Connect blog</a></li>
              <li><a href="#downloads">Downloads</a></li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="footer-nav-col">
            <h4 className="footer-nav-heading">Company</h4>
            <ul className="footer-nav-list">
              <li><a href="#about">About</a></li>
              <li><a href="#philosophy">Philosophy</a></li>
              <li><a href="#press">Press & media</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#csr">Finspirax Cares (CSR)</a></li>
              <li><a href="#tech">Finspirax.tech</a></li>
              <li><a href="#open-source">Open source</a></li>
              <li><a href="#referral">Referral program</a></li>
            </ul>
          </div>

          {/* Column 5: Quick links */}
          <div className="footer-nav-col">
            <h4 className="footer-nav-heading">Quick links</h4>
            <ul className="footer-nav-list">
              <li><a href="#upcoming-ipos">Upcoming IPOs</a></li>
              <li><a href="#brokerage-charges" onClick={(e) => { e.preventDefault(); onNavigate("terminal"); }}>Brokerage charges</a></li>
              <li><a href="#market-holidays">Market holidays</a></li>
              <li><a href="#economic-calendar">Economic calendar</a></li>
              <li><a href="#calculators" onClick={(e) => { e.preventDefault(); onNavigate("compounding"); }}>Calculators</a></li>
              <li><a href="#markets">Markets</a></li>
              <li><a href="#sectors">Sectors</a></li>
              <li><a href="#gift-nifty">Gift Nifty</a></li>
            </ul>
          </div>
        </div>

        {/* Middle Regulatory Notice Text */}
        <div className="footer-regulatory-section">
          <p className="reg-text">
            Finspirax Broking Ltd: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Finspirax Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: Finspirax Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <a href="mailto:complaints@finspirax.com">complaints@finspirax.com</a>, for DP related to <a href="mailto:dp@finspirax.com">dp@finspirax.com</a>. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF.
          </p>

          <p className="reg-text">
            Procedure to file a complaint on <a href="#scores">SEBI SCORES</a>: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances.
          </p>

          <p className="reg-text">
            <a href="#smart-odr">Smart Online Dispute Resolution</a> | <a href="#grievance">Grievances Redressal Mechanism</a>.
          </p>

          <p className="reg-text">
            Investments in securities market are subject to market risks; read all the related documents carefully before investing.
          </p>

          <p className="reg-text">
            Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.
          </p>

          <p className="reg-text">
            India's premier broker based on networth as per NSE. <a href="#factsheet">NSE broker factsheet</a>.
          </p>

          <p className="reg-text">
            *Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Finspirax and offering such services, please <a href="#ticket">create a ticket here</a>.
          </p>

          <p className="reg-text">
            *Customers availing insurance advisory services offered by Finspirax will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.
          </p>

          <p className="reg-text">
            Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded products. These are offered through Finspirax Broking Limited (SEBI Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are regulated by the Reserve Bank of India (RBI).
          </p>
        </div>

        {/* Bottom Legal Navigation Row */}
        <div className="footer-bottom-legal-bar">
          <div className="legal-links-row">
            <a href="#nse">NSE</a>
            <a href="#bse">BSE</a>
            <a href="#mcx">MCX</a>
            <a href="#msei">MSEI</a>
            <a href="#terms">Terms & conditions</a>
            <a href="#policies">Policies & procedures</a>
            <a href="#privacy">Privacy policy</a>
            <a href="#disclosure">Disclosure</a>
            <a href="#investor-attention">For investor's attention</a>
            <a href="#charter">Investor charter</a>
            <a href="#sitemap">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

