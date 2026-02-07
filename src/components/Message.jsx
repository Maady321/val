import { useState } from 'react';
import '../styles/Message.css';

/**
 * Message Component
 * Heartfelt message section with reveal animation for Rowdy
 * Features: Hidden message, reveal button, glassmorphism card
 */
const Message = ({ onReveal }) => {
  const [isRevealed, setIsRevealed] = useState(false);

  // Handle message reveal with callback
  const handleReveal = () => {
    setIsRevealed(true);
    if (onReveal) {
      onReveal(); // Trigger parent callback (e.g., for animations)
    }
  };

  return (
    <section className="message-section">
      <div className="message-container">
        {/* Introduction text */}
        <div className="message-intro">
          <h2 className="message-heading">A Message for You</h2>
          <p className="intro-text">
            On this special Rose Day, I wanted to share something from the heart.
            Click below to reveal your message.
          </p>
        </div>

        {/* Reveal button - only show if message not revealed */}
        {!isRevealed && (
          <div className="reveal-button-container">
            <button
              className="btn btn-primary reveal-btn"
              onClick={handleReveal}
              aria-label="Click to reveal your special message"
            >
              <span className="rose-icon" role="img" aria-label="rose">
                🌹
              </span>
              Open Your Rose
              <span className="sparkle-btn" role="img" aria-label="sparkle">
                ✨
              </span>
            </button>
          </div>
        )}

        {/* Hidden message card - revealed on button click */}
        <div className={`hidden-message ${isRevealed ? 'revealed' : ''}`}>
          <div className="message-card">
            <p className="message-text">
              <strong>Rowdy,</strong><br/><br/>
              Like a rose that blooms with grace and beauty, you bring color and 
              warmth to every moment. Your presence is a gift, your smile a treasure, 
              and your heart a garden of kindness. On this Rose Day, I want you to 
              know how much you mean to me. You are cherished, valued, and deeply 
              appreciated. May your life be filled with love, joy, and endless 
              beautiful moments.
            </p>
            <p className="message-signature">With love and admiration 💕</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Message;

