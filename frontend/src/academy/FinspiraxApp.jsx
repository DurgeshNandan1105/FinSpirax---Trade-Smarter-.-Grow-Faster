import React, { useState } from "react";
import "./FinspiraxApp.css";
import "./LearnByInvesting.css";
import Navbar from "./components/Navbar";
import HeroRoadmap from "./components/HeroRoadmap";
import RoadmapLevels from "./components/RoadmapLevels";
import RoadmapLessonModal from "./components/RoadmapLessonModal";
import TradingEngineSection from "./components/TradingEngineSection";
import SipCompoundingSection from "./components/SipCompoundingSection";
import TechnicalAnalysisSection from "./components/TechnicalAnalysisSection";
import DerivativesSection from "./components/DerivativesSection";
import TaxationSection from "./components/TaxationSection";
import CertificationSection from "./components/CertificationSection";
import GlossarySection from "./components/GlossarySection";
import Footer from "./components/Footer";

import { ROADMAP_LEVELS } from "./data/finspiraxRoadmapData";

export default function FinspiraxApp() {
  const [activeSection, setActiveSection] = useState("roadmap");
  const [selectedTier, setSelectedTier] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // User gamification state
  const [userStats, setUserStats] = useState({
    name: "Michael Scott",
    streak: 1,
    bananas: 840,
    xp: 920,
    level: 6,
  });

  // Completed topic IDs
  const [completedTopics, setCompletedTopics] = useState(["l1-t1", "l2-t1"]);

  // Active Lesson Modal
  const [activeTopic, setActiveTopic] = useState(null);
  const [activeTopicLevel, setActiveTopicLevel] = useState(null);

  // Open topic lesson modal
  const handleSelectTopic = (topic, level) => {
    setActiveTopic(topic);
    setActiveTopicLevel(level);
  };

  // Complete a topic lesson
  const handleCompleteTopic = (topicId, bananasEarned, xpEarned) => {
    setCompletedTopics((prev) =>
      prev.includes(topicId) ? prev : [...prev, topicId]
    );

    setUserStats((prev) => ({
      ...prev,
      bananas: prev.bananas + bananasEarned,
      xp: prev.xp + xpEarned,
    }));
  };

  // Continue to the first uncompleted topic
  const handleContinueNext = () => {
    for (const lvl of ROADMAP_LEVELS) {
      for (const t of lvl.topics) {
        if (!completedTopics.includes(t.id)) {
          setActiveTopic(t);
          setActiveTopicLevel(lvl);
          return;
        }
      }
    }
    // If all completed, open first
    setActiveTopic(ROADMAP_LEVELS[0].topics[0]);
    setActiveTopicLevel(ROADMAP_LEVELS[0]);
  };

  // Simulated trade completed in Trading Lab
  const handleTradeComplete = () => {
    setUserStats((prev) => ({
      ...prev,
      bananas: prev.bananas + 30,
      xp: prev.xp + 35,
    }));
  };

  return (
    <div className={`finspirax-app-root ${darkMode ? "dark-mode" : "light-mode"}`}>
      {/* Sticky Full-Width Header */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        userStats={userStats}
      />

      {/* Main Full-Size Viewport Content */}
      <main className="main-viewport-content">
        {/* SECTION 1: 14-LEVEL ROADMAP EXPLORER */}
        {activeSection === "roadmap" && (
          <div className="section-container">
            <HeroRoadmap
              selectedTier={selectedTier}
              setSelectedTier={setSelectedTier}
              completedCount={completedTopics.length}
              onContinueNext={handleContinueNext}
            />
            <RoadmapLevels
              selectedTier={selectedTier}
              searchQuery={searchQuery}
              completedTopics={completedTopics}
              onSelectTopic={handleSelectTopic}
            />
          </div>
        )}

        {/* SECTION 2: TRADING TERMINAL & ORDERS LAB */}
        {activeSection === "terminal" && (
          <div className="section-container">
            <TradingEngineSection onTradeComplete={handleTradeComplete} />
          </div>
        )}

        {/* SECTION 3: SIP & COMPOUNDING LAB */}
        {activeSection === "compounding" && (
          <div className="section-container">
            <SipCompoundingSection />
          </div>
        )}

        {/* SECTION 4: CANDLESTICK & TECHNICAL ANALYSIS LAB */}
        {activeSection === "technical" && (
          <div className="section-container">
            <TechnicalAnalysisSection />
          </div>
        )}

        {/* SECTION 5: DERIVATIVES & OPTIONS PAYOFF LAB */}
        {activeSection === "derivatives" && (
          <div className="section-container">
            <DerivativesSection />
          </div>
        )}

        {/* SECTION 6: INDIAN TAXATION & COMPLIANCE */}
        {activeSection === "taxation" && (
          <div className="section-container">
            <TaxationSection />
          </div>
        )}

        {/* SECTION 7: OFFICIAL CERTIFICATION EXAM */}
        {activeSection === "certification" && (
          <div className="section-container">
            <CertificationSection user={userStats} />
          </div>
        )}

        {/* SECTION 8: JARGON BUSTER (MARKET GLOSSARY) */}
        {activeSection === "glossary" && (
          <div className="section-container">
            <GlossarySection />
          </div>
        )}
      </main>

      {/* Active Lesson & Quiz Reader Modal */}
      {activeTopic && (
        <RoadmapLessonModal
          topic={activeTopic}
          level={activeTopicLevel}
          isCompleted={completedTopics.includes(activeTopic.id)}
          onClose={() => setActiveTopic(null)}
          onComplete={handleCompleteTopic}
        />
      )}

      {/* Footer */}
      <Footer onNavigate={setActiveSection} />
    </div>
  );
}
