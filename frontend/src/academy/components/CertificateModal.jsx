/* eslint-disable */
import React, { useState } from "react";
import confetti from "canvas-confetti";
import { X, Award, Printer, ShieldCheck, Sparkles, Download } from "lucide-react";

export default function CertificateModal({ user, onClose }) {
  const [candidateName, setCandidateName] = useState(user?.name || "Michael Scott");

  const handlePrint = () => {
    window.print();
  };

  const certificateId = `FINX-${Math.floor(100000 + Math.random() * 900000)}`;
  const issueDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card cert-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-badge-row">
            <span className="unit-pill">Official Recognition</span>
            <span className="duration-pill">🏆 Finspirax Academy</span>
            <span className="reward-pill">💎 Verified Certificate</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-scroll-body">
          <div className="cert-editor-row">
            <label>Name on Certificate:</label>
            <input
              type="text"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              className="cert-name-input"
              placeholder="Enter your full name"
            />
          </div>

          {/* Printable Certificate Canvas */}
          <div className="certificate-canvas" id="printable-certificate">
            <div className="cert-border-inner">
              <div className="cert-top-branding">
                <span className="cert-brand-logo">finspirax</span>
                <span className="cert-sub-brand">VARSITY & FINANCIAL ACADEMY</span>
              </div>

              <div className="cert-badge-symbol">
                <Award size={48} className="gold-medal" />
              </div>

              <h1 className="cert-headline">CERTIFICATE OF EXCELLENCE</h1>
              <p className="cert-preamble">This is to certify that</p>

              <h2 className="cert-recipient">{candidateName}</h2>

              <p className="cert-description">
                has successfully completed the comprehensive curriculum in <strong>Stock Market Fundamentals, Finspirax Order Execution Mechanics, Risk Management, and Financial Wealth Creation</strong> on Finspirax.
              </p>

              <div className="cert-meta-grid">
                <div className="cert-meta-col">
                  <span className="meta-label">ISSUED ON</span>
                  <strong>{issueDate}</strong>
                </div>

                <div className="cert-meta-col seal-col">
                  <div className="official-seal">
                    <ShieldCheck size={28} />
                    <span>VERIFIED FINSPIRAX</span>
                  </div>
                </div>

                <div className="cert-meta-col">
                  <span className="meta-label">CERTIFICATE ID</span>
                  <strong className="cert-id-code">{certificateId}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer cert-footer-actions">
          <button className="btn-3d btn-primary" onClick={handlePrint}>
            <Printer size={16} /> Print or Save as PDF
          </button>
          <button className="btn-3d btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

