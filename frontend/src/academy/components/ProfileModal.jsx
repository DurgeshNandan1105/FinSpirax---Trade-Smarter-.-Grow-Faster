/* eslint-disable */
import React, { useState } from "react";
import { X, User, Flame, Award, RefreshCw, Check } from "lucide-react";

const AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
];

export default function ProfileModal({ user, onUpdateUser, onReset, onClose }) {
  const [name, setName] = useState(user.name);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);

  const handleSave = () => {
    onUpdateUser({
      ...user,
      name,
      avatar: selectedAvatar,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card profile-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-badge-row">
            <span className="unit-pill">Investor Profile</span>
            <span className="duration-pill">Level {user.level}</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-scroll-body">
          <div className="profile-edit-avatar-section">
            <img src={selectedAvatar} alt={name} className="profile-large-avatar" />
            <div className="avatar-pick-row">
              {AVATARS.map((av, idx) => (
                <button
                  key={idx}
                  className={`avatar-choice-btn ${selectedAvatar === av ? "selected" : ""}`}
                  onClick={() => setSelectedAvatar(av)}
                >
                  <img src={av} alt="Option" />
                  {selectedAvatar === av && <Check size={14} className="check-badge" />}
                </button>
              ))}
            </div>
          </div>

          <div className="profile-form-group">
            <label>Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="profile-input"
              placeholder="Your name"
            />
          </div>

          <div className="profile-stats-grid">
            <div className="profile-stat-box">
              <span className="stat-label">Daily Streak</span>
              <strong className="stat-val">🔥 {user.streak} Day</strong>
            </div>
            <div className="profile-stat-box">
              <span className="stat-label">FinCoins</span>
              <strong className="stat-val">🍌 {user.bananas}</strong>
            </div>
            <div className="profile-stat-box">
              <span className="stat-label">Gems</span>
              <strong className="stat-val">💎 {user.gems}</strong>
            </div>
            <div className="profile-stat-box">
              <span className="stat-label">Total XP</span>
              <strong className="stat-val">⚡ {user.xp} XP</strong>
            </div>
          </div>

          <div className="reset-section">
            <button className="reset-btn" onClick={onReset}>
              <RefreshCw size={14} /> Reset Progress to Default
            </button>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-3d btn-primary" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

