import React from 'react';

function GameCard({ title, genre, players, rating, color, onSelect }) {
  return (
    <div className="game-card">
      <div className="game-banner" style={{ background: color }}>
        <span className="rating-badge">★ {rating}</span>
      </div>
      <div className="game-content">
        <h3>{title}</h3>
        <p className="game-genre">{genre}</p>
        <div className="game-meta">
          <span>👥 {players}</span>
        </div>
        <button className="btn btn-outline" onClick={() => onSelect(title)}>
          O'yinni tanlash
        </button>
      </div>
    </div>
  );
}

export default GameCard;
