import '../styles/Hero.css';

/**
 * Hero Component
 * Premium landing section with personalized greeting for Rowdy
 * Features: Animated title, floating emojis, sparkle effects
 */
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        {/* Sparkle decorations */}
        <div className="sparkles">
          <span className="sparkle">✨</span>
          <span className="sparkle">💖</span>
          <span className="sparkle">✨</span>
        </div>

        {/* Main title with gradient text effect */}
        <h1 className="hero-title">
          Happy Rose Day
          <span className="hero-emoji" role="img" aria-label="rose">
            🌹
          </span>
        </h1>

        {/* Personalized subtitle for Rowdy */}
        <p className="hero-subtitle hero-name">
          Dear Rowdy 💕
        </p>

        <p className="hero-tagline">
          A special message crafted just for you
        </p>

        {/* Floating hearts */}
        <div className="floating-hearts">
          <span className="heart">💗</span>
          <span className="heart">💝</span>
          <span className="heart">💖</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
