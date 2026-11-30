/* eslint-disable */
import React, { useState } from "react";
import confetti from "canvas-confetti";
import { X, CheckCircle2, AlertCircle, ArrowRight, Sparkles, BookOpen, ShieldCheck, HelpCircle } from "lucide-react";

export default function RoadmapLessonModal({ topic, level, onClose, onComplete, isCompleted }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  if (!topic) return null;

  const handleOptionSelect = (index) => {
    if (submitted) return;
    setSelectedOption(index);
  };

  const handleSubmitQuiz = () => {
    if (selectedOption === null) return;
    setSubmitted(true);
    setShowExplanation(true);

    if (selectedOption === topic.quiz.answer) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      onComplete(topic.id, 25, 40);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card lesson-modal-large" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-badge-row">
            <span className="unit-pill">Level {level?.level || 1}: {level?.title || "Fundamentals"}</span>
            <span className="duration-pill">⏱ {topic.duration}</span>
            <span className="reward-pill">🍌 +25 FinCoins</span>
            <span className="reward-pill xp-pill">⚡ +40 XP</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Lesson Content */}
        <div className="modal-scroll-body">
          <div className="lesson-hero-header">
            <span className="lesson-level-icon">{level?.icon || "🌱"}</span>
            <div>
              <span className="lesson-category-eyebrow">{topic.category}</span>
              <h2 className="lesson-main-title">{topic.title}</h2>
              <p className="lesson-concept-tag">{topic.concept}</p>
            </div>
          </div>

          {/* Core Concept Breakdown */}
          <div className="lesson-section-box">
            <h4 className="section-title">
              <BookOpen size={17} /> The Core Concept
            </h4>
            <p className="section-body-text">{topic.overview}</p>
          </div>

          {/* Finspirax Pro Insight */}
          <div className="finspirax-insight-card">
            <div className="insight-card-header">
              <ShieldCheck size={19} className="shield-green" />
              <strong>Finspirax Pro Insight</strong>
            </div>
            <p className="insight-card-text">{topic.finspiraxInsight}</p>
          </div>

          {/* Key Takeaways */}
          <div className="takeaways-card">
            <h4>Key Takeaways</h4>
            <ul className="takeaways-list">
              {topic.keyPoints.map((point, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={16} className="bullet-check" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Knowledge Check Quiz */}
          <div className="lesson-quiz-box">
            <div className="quiz-banner">
              <div className="quiz-title-row">
                <Sparkles size={18} className="sparkle-amber" />
                <h4>Quick Knowledge Check</h4>
              </div>
              <span className="quiz-points-badge">+40 XP</span>
            </div>

            <p className="quiz-prompt-text">{topic.quiz.question}</p>

            <div className="quiz-options-list">
              {topic.quiz.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === topic.quiz.answer;
                let optClass = "quiz-choice-btn";

                if (submitted) {
                  if (isCorrect) optClass += " correct";
                  else if (isSelected && !isCorrect) optClass += " wrong";
                } else if (isSelected) {
                  optClass += " selected";
                }

                return (
                  <button
                    key={idx}
                    className={optClass}
                    onClick={() => handleOptionSelect(idx)}
                    disabled={submitted}
                  >
                    <span className="choice-alpha">{String.fromCharCode(65 + idx)}</span>
                    <span className="choice-text">{opt}</span>
                    {submitted && isCorrect && <CheckCircle2 size={18} className="icon-right" />}
                    {submitted && isSelected && !isCorrect && <AlertCircle size={18} className="icon-wrong" />}
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className={`quiz-feedback-banner ${selectedOption === topic.quiz.answer ? "success" : "retry"}`}>
                <strong>
                  {selectedOption === topic.quiz.answer ? "🎉 Correct! Outstanding work!" : "💡 Here is the key concept to remember:"}
                </strong>
                <p>{topic.quiz.explanation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          {!submitted ? (
            <button
              className="btn-3d btn-primary"
              disabled={selectedOption === null}
              onClick={handleSubmitQuiz}
            >
              Verify Answer <ArrowRight size={16} />
            </button>
          ) : (
            <button className="btn-3d btn-primary" onClick={onClose}>
              Complete & Continue <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

