import { useEffect, useState } from 'react';
import '../styles/RoseAnimation.css';

/**
 * RoseAnimation Component
 * Interactive rose with floating petals and heart particles
 * Features: Click interaction, petal fall animation, floating rose
 */
const RoseAnimation = ({ isActive }) => {
  const [petals, setPetals] = useState([]);
  const [hearts, setHearts] = useState([]);

  // Create falling petals effect
  const createPetals = () => {
    const newPetals = [];
    const petalCount = 15;

    for (let i = 0; i < petalCount; i++) {
      newPetals.push({
        id: Date.now() + i,
        left: Math.random() * 100, // Random horizontal position (%)
        delay: Math.random() * 2, // Random delay (seconds)
        duration: 3 + Math.random() * 2, // Random duration (3-5 seconds)
        emoji: ['🌹', '🌺', '💐'][Math.floor(Math.random() * 3)],
      });
    }

    setPetals(newPetals);

    // Clear petals after animation
    setTimeout(() => {
      setPetals([]);
    }, 6000);
  };

  // Create heart particles on rose click
  const createHearts = (event) => {
    const newHearts = [];
    const heartCount = 8;
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < heartCount; i++) {
      const angle = (Math.PI * 2 * i) / heartCount;
      const distance = 50;

      newHearts.push({
        id: Date.now() + i,
        left: centerX + Math.cos(angle) * distance,
        top: centerY + Math.sin(angle) * distance,
      });
    }

    setHearts(newHearts);

    // Clear hearts after animation
    setTimeout(() => {
      setHearts([]);
    }, 3000);
  };

  // Trigger petal animation when component becomes active
  useEffect(() => {
    if (isActive) {
      createPetals();
    }
  }, [isActive]);

  return (
    <>
      {/* Falling petals container */}
      <div className="rose-animation-section" aria-hidden="true">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="rose-petal falling"
            style={{
              left: `${petal.left}%`,
              animationDelay: `${petal.delay}s`,
              animationDuration: `${petal.duration}s`,
            }}
          >
            {petal.emoji}
          </div>
        ))}

        {/* Heart particles */}
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="heart-particle"
            style={{
              left: `${heart.left}px`,
              top: `${heart.top}px`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Floating rose in corner */}
      <div className="floating-rose-container" aria-hidden="true">
        <div className="floating-rose">🌹</div>
      </div>

      {/* Interactive rose (appears after message reveal) */}
      {isActive && (
        <div className="interactive-rose">
          <div
            className="rose-display"
            onClick={createHearts}
            role="button"
            tabIndex={0}
            aria-label="Click the rose for a surprise"
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                createHearts(e);
              }
            }}
          >
            🌹
          </div>
          <p style={{ marginTop: 'var(--spacing-md)', color: 'var(--text-secondary)' }}>
            Click the rose for a surprise!
          </p>
        </div>
      )}
    </>
  );
};

export default RoseAnimation;
