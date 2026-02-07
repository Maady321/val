import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Message from './components/Message';
import RoseAnimation from './components/RoseAnimation';
import ThemeToggle from './components/ThemeToggle';
import './styles/global.css';

/**
 * Main App Component
 * Premium Rose Day Web Application for Rowdy
 * 
 * Features:
 * - Personalized greeting for Rowdy
 * - Hidden message reveal with animation
 * - Interactive rose with particle effects
 * - Theme toggle (light/dark romantic themes)
 * - Auto-playing background music
 * - Fully responsive design
 * - Accessibility-friendly
 */
function App() {
  // State management
  const [isAnimationActive, setIsAnimationActive] = useState(false); // Rose animation trigger

  // Auto-play background music on component mount
  useEffect(() => {
    const audio = new Audio('/romantic-music.mp3');
    audio.loop = true;
    audio.volume = 0.25; // 25% volume for soft background ambiance
    
    // Attempt to play (may be blocked by browser autoplay policy)
    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        // Autoplay was prevented - will play on first user interaction
        console.log('Autoplay prevented. Music will play on first interaction.');
        
        // Play on first user interaction
        const playOnInteraction = () => {
          audio.play();
          document.removeEventListener('click', playOnInteraction);
          document.removeEventListener('touchstart', playOnInteraction);
        };
        
        document.addEventListener('click', playOnInteraction);
        document.addEventListener('touchstart', playOnInteraction);
      });
    }
    
    // Cleanup function
    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // Handle message reveal - triggers rose petal animation
  const handleMessageReveal = () => {
    setIsAnimationActive(true);
  };

  return (
    <div className="app">
      {/* Theme control */}
      <ThemeToggle />

      {/* Main content sections */}
      <Hero />
      <Message onReveal={handleMessageReveal} />

      {/* Interactive rose animations */}
      <RoseAnimation isActive={isAnimationActive} />
    </div>
  );
}

export default App;


