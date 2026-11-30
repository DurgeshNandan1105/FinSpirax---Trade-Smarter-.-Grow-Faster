/* eslint-disable */
import React, { useState } from "react";
import confetti from "canvas-confetti";
import { X, CheckCircle2, AlertCircle, ArrowRight, Sparkles, BookOpen, ShieldCheck } from "lucide-react";

export default function LessonModal({ lesson, unit, onClose, onComplete, isCompleted }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  if (!lesson) return null;

  const handleOptionSelect = (index) => {
    if (submitted) return;
    setSelectedOption(index);
  };

  const handleSubmitQuiz = () => {
    if (selectedOption === null) return;
    setSubmitted(true);
    setShowExplanation(true);

    if (selectedOption === lesson.quiz.answer) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      onComplete(lesson.id, lesson.bananas, lesson.xp);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card lesson-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-badge-row">
            <span className="unit-pill">{unit?.title || "Investing"}</span>
            <span className="duration-pill">⏱ {lesson.duration}</span>
            <span className="reward-pill">🍌 +{lesson.bananas} FinCoins</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {/* Lesson Body */}
        <div className="modal-scroll-body">
          <div className="lesson-hero-title">
            <span className="lesson-icon-large">{unit?.icon || "🌱"}</span>
            <div>
              <h2>{lesson.title}</h2>
              <p className="lesson-concept-tag">{lesson.concept}</p>
            </div>
          </div>

          <div className="lesson-section">
            <h4 className="section-subtitle">
              <BookOpen size={16} /> The Big Idea
            </h4>
            <p className="section-text">{lesson.overview}</p>
          </div>

          {/* Finspirax Pro Insight */}
          <div className="finspirax-highlight-box">
            <div className="finspirax-highlight-title">
              <ShieldCheck size={18} />
              <strong>Finspirax Pro Insight</strong>
            </div>
            <p>{lesson.finspiraxInsight}</p>
          </div>

          {/* Key Bullet Points */}
          <div className="key-points-box">
            <h4>Key Takeaways</h4>
            <ul>
              {lesson.keyPoints.map((point, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={16} className="bullet-icon" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bite-Sized Interactive Knowledge Check */}
          <div className="quiz-container">
            <div className="quiz-header">
              <Sparkles size={18} className="sparkle-icon" />
              <h4>Quick Knowledge Check</h4>
              <span className="quiz-xp-badge">+{lesson.xp} XP</span>
            </div>

            <p className="quiz-question">{lesson.quiz.question}</p>

            <div className="quiz-options">
              {lesson.quiz.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === lesson.quiz.answer;
                let optClass = "quiz-option-btn";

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
                    <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                    <span className="option-label">{option}</span>
                    {submitted && isCorrect && <CheckCircle2 size={18} className="option-status-icon" />}
                    {submitted && isSelected && !isCorrect && <AlertCircle size={18} className="option-status-icon" />}
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className={`quiz-feedback-box ${selectedOption === lesson.quiz.answer ? "success" : "retry"}`}>
                <strong>
                  {selectedOption === lesson.quiz.answer ? "🎉 Spot on! Great job!" : "💡 Not quite, but here's the lesson:"}
                </strong>
                <p>{lesson.quiz.explanation}</p>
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
              Check Answer <ArrowRight size={16} />
            </button>
          ) : (
            <button className="btn-3d btn-primary" onClick={onClose}>
              Continue Learning <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

