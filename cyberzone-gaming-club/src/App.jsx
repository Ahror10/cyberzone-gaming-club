import React, { useState } from 'react';
import GameCard from './components/GameCard';
import TariffCard from './components/TariffCard';
import { gamesData, tariffsData } from './data/mockData';

function App() {
  const [notification, setNotification] = useState(null);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const handleSelectGame = (title) => {
    showToast(`🎮 "${title}" o'yini tanlandi! Turnir yoki oddiy o'yin uchun joy band qiling.`);
  };

  const handleBookTariff = (name, price) => {
    showToast(`✅ "${name}" tarifi (${price}) muvaffaqiyatli tanlandi!`);
  };

  return (
    <div className="app">
      {notification && <div className="toast">{notification}</div>}

      <header className="navbar">
        <div className="container nav-content">
          <div className="logo">
            Cyber<span>Zone</span>
          </div>
          <nav>
            <a href="#games">O'yinlar</a>
            <a href="#tariffs">Tariflar</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h1>Haqiqiy kibersport muhitiga xush kelibsiz</h1>
          <p>
            Eng kuchli kompyuterlar, qulay o'rindiqlar va sevimli o'yinlaringiz bir joyda.
          </p>
        </section>

        {/* 1-bo'lim: Ommabop o'yinlar */}
        <section id="games" className="section">
          <h2 className="section-title">Ommabop o'yinlar</h2>
          <div className="games-grid">
            {gamesData.map((game) => (
              <GameCard
                key={game.id}
                title={game.title}
                genre={game.genre}
                players={game.players}
                rating={game.rating}
                color={game.color}
                onSelect={handleSelectGame}
              />
            ))}
          </div>
        </section>

        {/* 2-bo'lim: Tariflar va Narxlar */}
        <section id="tariffs" className="section">
          <h2 className="section-title">Tariflar va Narxlar</h2>
          <div className="tariffs-grid">
            {tariffsData.map((tariff) => (
              <TariffCard
                key={tariff.id}
                name={tariff.name}
                price={tariff.price}
                duration={tariff.duration}
                features={tariff.features}
                isPopular={tariff.isPopular}
                onBook={handleBookTariff}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 CyberZone O'yin Klubi. Barcha huquqlar himoyalangan.</p>
      </footer>
    </div>
  );
}

export default App;
