/* eslint-disable */
import React, { useState } from "react";
import { X, Search, BookOpen, Tag } from "lucide-react";
import { GLOSSARY_TERMS } from "../data/finspiraxCourseData";

export default function GlossaryModal({ onClose }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(GLOSSARY_TERMS.map((item) => item.category))];

  const filtered = GLOSSARY_TERMS.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const query = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !query ||
      item.term.toLowerCase().includes(query) ||
      item.def.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card glossary-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-badge-row">
            <span className="unit-pill">Market Jargon Buster</span>
            <span className="duration-pill">📖 40+ Essential Terms</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-scroll-body">
          <div className="glossary-search-bar">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search any market term (e.g. GTT, STT, CNC, P/E, Demat)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="glossary-input"
            />
          </div>

          <div className="glossary-category-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`glossary-cat-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="glossary-list-grid">
            {filtered.map((item, idx) => (
              <div key={idx} className="glossary-card">
                <div className="term-header">
                  <h4>{item.term}</h4>
                  <span className="term-tag">{item.category}</span>
                </div>
                <p className="term-definition">{item.def}</p>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="empty-glossary">
                <p>No matching terms found. Try a different search query!</p>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-3d btn-primary" onClick={onClose}>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

