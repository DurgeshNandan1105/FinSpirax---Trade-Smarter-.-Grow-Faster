/* eslint-disable */
import React, { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, BookOpen, ArrowRight, Zap, Award } from "lucide-react";
import { ROADMAP_LEVELS } from "../data/finspiraxRoadmapData";

export default function RoadmapLevels({
  selectedTier,
  searchQuery,
  completedTopics,
  onSelectTopic,
}) {
  // Track expanded levels (by default all open or first 4 open)
  const [expandedLevels, setExpandedLevels] = useState({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
  });

  const toggleLevel = (lvlNum) => {
    setExpandedLevels((prev) => ({
      ...prev,
      [lvlNum]: !prev[lvlNum],
    }));
  };

  // Filter levels by tier and search query
  const filteredLevels = ROADMAP_LEVELS.filter((level) => {
    const matchesTier = selectedTier === "all" || level.tier === selectedTier;
    const q = searchQuery.toLowerCase().trim();

    if (!q) return matchesTier;

    const matchesSearch =
      level.title.toLowerCase().includes(q) ||
      level.subtitle.toLowerCase().includes(q) ||
      level.summary.toLowerCase().includes(q) ||
      level.topics.some(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.concept.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );

    return matchesTier && matchesSearch;
  });

  return (
    <div className="roadmap-levels-container">
      {filteredLevels.map((lvl) => {
        const isExpanded = !!expandedLevels[lvl.level] || searchQuery.length > 0;
        const totalInLevel = lvl.topics.length;
        const completedInLevel = lvl.topics.filter((t) =>
          completedTopics.includes(t.id)
        ).length;
        const isLevelFinished = totalInLevel > 0 && completedInLevel === totalInLevel;

        return (
          <div
            key={lvl.level}
            className={`level-card ${isLevelFinished ? "finished" : ""}`}
            style={{ "--lvl-color": lvl.badgeColor }}
          >
            {/* Level Banner Header */}
            <div
              className="level-header"
              onClick={() => toggleLevel(lvl.level)}
            >
              <div className="level-header-left">
                <span className="level-icon-badge">{lvl.icon}</span>
                <div className="level-title-col">
                  <div className="level-tag-row">
                    <span className="level-number-pill">LEVEL {lvl.level}</span>
                    <span
                      className="tier-badge"
                      style={{
                        backgroundColor: lvl.bgColor,
                        color: lvl.badgeColor,
                        borderColor: lvl.badgeColor,
                      }}
                    >
                      {lvl.tier}
                    </span>
                    <span className="level-progress-pill">
                      {completedInLevel}/{totalInLevel} Completed
                    </span>
                  </div>
                  <h3 className="level-main-title">{lvl.title}</h3>
                  <p className="level-subtitle">{lvl.subtitle}</p>
                </div>
              </div>

              <div className="level-header-right">
                <button className="expand-toggle-btn" aria-label="Toggle">
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
              </div>
            </div>

            {/* Level Topics Grid (When expanded) */}
            {isExpanded && (
              <div className="level-topics-grid">
                {lvl.topics.map((topic, idx) => {
                  const isDone = completedTopics.includes(topic.id);

                  return (
                    <div
                      key={topic.id}
                      className={`topic-card ${isDone ? "completed" : ""}`}
                      onClick={() => onSelectTopic(topic, lvl)}
                    >
                      <div className="topic-card-top">
                        <span className="topic-number">0{idx + 1}</span>
                        <span className="topic-category-tag">{topic.category}</span>
                        <span className="topic-duration">⏱ {topic.duration}</span>
                        {isDone && (
                          <span className="done-check-badge">
                            <CheckCircle2 size={16} /> Completed
                          </span>
                        )}
                      </div>

                      <h4 className="topic-card-title">{topic.title}</h4>
                      <p className="topic-card-concept">{topic.concept}</p>
                      <p className="topic-card-overview">{topic.overview.slice(0, 120)}...</p>

                      <div className="topic-card-footer">
                        <span className="learn-cta">
                          Start Lesson <ArrowRight size={14} />
                        </span>
                        <span className="xp-tag">+35 XP</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {filteredLevels.length === 0 && (
        <div className="no-roadmap-results">
          <h3>No topics found for "{searchQuery}"</h3>
          <p>Try searching for words like 'GTT', 'P/E', 'Options', 'CAGR', 'STT', or 'Candlesticks'.</p>
        </div>
      )}
    </div>
  );
}

