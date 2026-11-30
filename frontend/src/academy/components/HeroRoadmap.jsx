/* eslint-disable */
import React from "react";
import { Sparkles, BookOpen, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import { TOTAL_TOPICS_COUNT } from "../data/finspiraxRoadmapData";

export default function HeroRoadmap({
  selectedTier,
  setSelectedTier,
  completedCount,
  onContinueNext,
}) {
  const tiers = [
    { id: "all", label: "All Levels (1–14)", count: "14 Levels" },
    { id: "Beginner", label: "Beginner (Levels 1–4)", count: "Foundations & Terminal" },
    { id: "Intermediate", label: "Intermediate (Levels 5–8)", count: "Valuation & Charts" },
    { id: "Advanced", label: "Advanced (Levels 9–11)", count: "F&O & Taxation" },
    { id: "Professional", label: "Professional & Quant (Levels 12–14)", count: "Research & Models" },
  ];

  const progressPercent = Math.round((completedCount / TOTAL_TOPICS_COUNT) * 100);

  return (
    <section className="hero-section">
      <div className="hero-top-eyebrow">
        <span className="eyebrow-pill">
          <Sparkles size={13} className="eyebrow-icon" /> COMPLETE INVESTING ROADMAP
        </span>
        <span className="free-tag">100% Free · No Real Money Risk</span>
      </div>

      <h1 className="hero-title">
        Master the Indian Stock Market. <br />
        <span className="gradient-highlight">From Zero to Quantitative Pro.</span>
      </h1>

      <p className="hero-subtitle">
        The complete 14-level curriculum covering financial literacy, stock fundamentals, Finspirax order execution, company valuation, mutual funds, derivatives, risk management, and financial modelling.
      </p>

      {/* Hero Stats & Progress Bar */}
      <div className="hero-progress-card">
        <div className="progress-info-row">
          <div>
            <span className="progress-label">YOUR ROADMAP PROGRESS</span>
            <div className="progress-counter">
              <strong>{completedCount}</strong> of {TOTAL_TOPICS_COUNT} topics completed
            </div>
          </div>
          <button className="continue-next-btn" onClick={onContinueNext}>
            Continue Next Lesson <ArrowRight size={15} />
          </button>
        </div>

        <div className="hero-progress-track">
          <div
            className="hero-progress-fill"
            style={{ width: `${Math.max(5, progressPercent)}%` }}
          />
        </div>
      </div>

      {/* Tier Filter Buttons */}
      <div className="tier-filter-row">
        {tiers.map((t) => (
          <button
            key={t.id}
            className={`tier-pill-btn ${selectedTier === t.id ? "active" : ""}`}
            onClick={() => setSelectedTier(t.id)}
          >
            <span className="tier-pill-title">{t.label}</span>
            <span className="tier-pill-sub">{t.count}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

