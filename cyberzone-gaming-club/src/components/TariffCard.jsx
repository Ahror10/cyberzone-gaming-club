import React from 'react';

function TariffCard({ name, price, duration, features, isPopular, onBook }) {
  return (
    <div className={`tariff-card ${isPopular ? 'popular' : ''}`}>
      {isPopular && <span className="popular-badge">Eng ommabop</span>}
      <h3>{name}</h3>
      <div className="price-box">
        <span className="price">{price}</span>
        <span className="duration"> / {duration}</span>
      </div>
      <ul className="features-list">
        {features.map((feature, index) => (
          <li key={index}>✓ {feature}</li>
        ))}
      </ul>
      <button
        className={`btn ${isPopular ? 'btn-primary' : 'btn-outline'}`}
        onClick={() => onBook(name, price)}
      >
        Band qilish
      </button>
    </div>
  );
}

export default TariffCard;
