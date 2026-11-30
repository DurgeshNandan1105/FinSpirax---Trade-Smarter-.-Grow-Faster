/* eslint-disable */
import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Award, CheckCircle2, AlertCircle, Printer, Sparkles, ShieldCheck } from "lucide-react";

const EXAM_QUESTIONS = [
  {
    q: "Under the latest Indian tax laws, what is the Short-Term Capital Gains (STCG) tax rate on listed equity shares held under 12 months?",
    options: ["10%", "15%", "20%", "30%"],
    answer: 2,
    explanation: "Budget 2024 revised STCG on listed equities to 20% flat."
  },
  {
    q: "How long does a Finspirax GTT (Good Till Triggered) order remain active on cloud servers?",
    options: ["Until 3:30 PM today", "1 Week", "Up to 1 Year (365 days)", "Forever"],
    answer: 2,
    explanation: "GTT orders remain active for up to 1 year unless triggered or cancelled."
  },
  {
    q: "If you buy shares under product code CNC on Finspirax, what brokerage fee is charged?",
    options: ["₹20 flat", "₹0 (Zero Brokerage on Delivery)", "0.5% of trade value", "₹100 per share"],
    answer: 1,
    explanation: "Finspirax offers ₹0 brokerage on equity delivery investments."
  },
  {
    q: "What does the 1% Risk Rule state in professional risk management?",
    options: ["Never make more than 1% profit", "Never risk more than 1% of your total account capital on a single trade", "Always borrow 100x leverage", "Pay 1% to the broker"],
    answer: 1,
    explanation: "The 1% rule caps the maximum allowable loss on any single position to 1% of your overall capital."
  },
  {
    q: "Why do low-cost Direct Mutual Funds deliver higher returns than Regular plans for the exact same portfolio?",
    options: ["They buy different companies", "Direct plans eliminate distributor commissions, leading to lower ongoing expense ratios", "Direct plans are exempt from market volatility", "Banks guarantee them"],
    answer: 1,
    explanation: "Direct plans cut out agent commissions, which compound into higher returns over decades."
  },
  {
    q: "What does Theta measure in an options contract?",
    options: ["The daily rate of time decay of the option's premium", "The dividend yield", "The broker's salary", "The interest rate of the bank"],
    answer: 0,
    explanation: "Theta measures the loss of an option's premium purely due to the passage of time."
  },
  {
    q: "What is an economic moat in fundamental analysis?",
    options: ["A water ditch around the corporate office", "A durable competitive advantage that protects a company's profits from competitors", "A bank loan", "A tax deduction"],
    answer: 1,
    explanation: "An economic moat protects a business's high returns on capital from competitive pressure."
  },
  {
    q: "What is the primary characteristic of an Intraday (MIS) order on Finspirax?",
    options: ["It is held for 10 years", "It provides leverage but is automatically squared off before 3:15 PM today", "It pays dividends immediately", "It has no risk"],
    answer: 1,
    explanation: "MIS trades require less margin but must be closed out before the market closes on the same day."
  },
  {
    q: "If an investment grows from ₹1 Lakh to ₹2 Lakhs in 7 years, what metric accurately captures its annual compounded growth?",
    options: ["Simple Return", "CAGR (Compounded Annual Growth Rate)", "Daily Volume", "Beta"],
    answer: 1,
    explanation: "CAGR captures the geometric annual growth rate over multi-year holding periods."
  },
  {
    q: "Where are your shares legally stored when you invest on Finspirax?",
    options: ["On the broker's desktop computer", "Inside government-regulated Depositories (CDSL or NSDL)", "On social media", "In physical paper certificates at home"],
    answer: 1,
    explanation: "Shares reside safely inside CDSL or NSDL linked to your PAN in electronic dematerialized form."
  }
];

export default function CertificationSection({ user }) {
  const [examStarted, setExamStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [examFinished, setExamFinished] = useState(false);
  const [studentName, setStudentName] = useState(user?.name || "Michael Scott");

  const handleSelectAnswer = (qIdx, optIdx) => {
    if (examFinished) return;
    setAnswers((prev) => ({
      ...prev,
      [qIdx]: optIdx,
    }));
  };

  const handleFinishExam = () => {
    setExamFinished(true);
    const score = EXAM_QUESTIONS.reduce((acc, q, idx) => {
      return acc + (answers[idx] === q.answer ? 1 : 0);
    }, 0);

    if (score >= 7) {
      confetti({ particleCount: 100, spread: 90, origin: { y: 0.6 } });
    }
  };

  const score = EXAM_QUESTIONS.reduce((acc, q, idx) => {
    return acc + (answers[idx] === q.answer ? 1 : 0);
  }, 0);

  const passed = score >= 7;

  return (
    <section className="dedicated-section certification-section">
      <div className="section-header-row">
        <div>
          <span className="section-eyebrow">OFFICIAL ACCREDITATION</span>
          <h2 className="section-main-heading">Finspirax Certified Investor Examination</h2>
          <p className="section-description">
            Test your knowledge across all 14 levels of the curriculum. Score 70% or higher to unlock and download your verified Finspirax Certified Investor Certificate.
          </p>
        </div>
      </div>

      {!examStarted ? (
        <div className="exam-start-card">
          <Award size={48} className="award-gold-icon" />
          <h3>Are you ready to test your market knowledge?</h3>
          <p>
            10 randomized questions covering financial fundamentals, Finspirax order execution, valuation, technicals, derivatives, and taxation.
          </p>
          <button className="btn-3d btn-primary" onClick={() => setExamStarted(true)}>
            Start Examination <span>→</span>
          </button>
        </div>
      ) : !examFinished ? (
        <div className="exam-questions-card">
          <div className="exam-progress-row">
            <span>QUESTION PROGRESS</span>
            <strong>{Object.keys(answers).length} / {EXAM_QUESTIONS.length} Answered</strong>
          </div>

          <div className="questions-stream">
            {EXAM_QUESTIONS.map((item, qIdx) => (
              <div key={qIdx} className="exam-q-box">
                <span className="q-index-tag">Question 0{qIdx + 1}</span>
                <p className="q-text">{item.q}</p>

                <div className="exam-options-grid">
                  {item.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      className={`exam-choice-btn ${answers[qIdx] === oIdx ? "selected" : ""}`}
                      onClick={() => handleSelectAnswer(qIdx, oIdx)}
                    >
                      <span className="choice-circle">{String.fromCharCode(65 + oIdx)}</span>
                      <span>{opt}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            className="btn-3d btn-primary submit-exam-btn"
            disabled={Object.keys(answers).length < EXAM_QUESTIONS.length}
            onClick={handleFinishExam}
          >
            Submit Examination & View Certificate
          </button>
        </div>
      ) : (
        <div className="exam-result-flow">
          <div className="result-score-banner">
            <span className="result-score-label">FINAL SCORE</span>
            <h3 className={`result-score-num ${passed ? "pass" : "fail"}`}>
              {score} / {EXAM_QUESTIONS.length} ({score * 10}%)
            </h3>
            <p>
              {passed
                ? "🎉 Congratulations! You have demonstrated exceptional mastery across the 14 levels of the Finspirax curriculum."
                : "Keep learning! You need 70% to unlock the verified certificate. Review the lessons and try again."}
            </p>
          </div>

          {passed && (
            <div className="certificate-wrapper-box">
              <div className="name-editor-row">
                <label>Name on Certificate:</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="cert-name-input-field"
                />
              </div>

              {/* Printable Certificate */}
              <div className="official-cert-card" id="printable-cert">
                <div className="cert-inner-frame">
                  <span className="cert-top-brand">finspirax</span>
                  <span className="cert-sub-brand">ACADEMY & FINANCIAL VARSITY</span>

                  <Award size={48} className="cert-gold-shield" />

                  <h1 className="cert-title">CERTIFICATE OF EXCELLENCE</h1>
                  <p className="cert-certifies-text">This is proudly presented to</p>

                  <h2 className="cert-student-name">{studentName}</h2>

                  <p className="cert-body-statement">
                    for successfully demonstrating mastery in <strong>Indian Stock Market Fundamentals, Finspirax Order Execution, Fundamental Analysis, Risk Management, and Financial Wealth Creation</strong>.
                  </p>

                  <div className="cert-footer-grid">
                    <div>
                      <small>DATE OF ISSUANCE</small>
                      <strong>{new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</strong>
                    </div>
                    <div className="cert-seal">
                      <ShieldCheck size={26} />
                      <span>VERIFIED FINSPIRAX</span>
                    </div>
                    <div>
                      <small>CREDENTIAL ID</small>
                      <strong className="mono-id">FINX-{Math.floor(100000 + Math.random() * 900000)}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="cert-actions-row">
                <button className="btn-3d btn-primary" onClick={() => window.print()}>
                  <Printer size={16} /> Print or Save as PDF
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

