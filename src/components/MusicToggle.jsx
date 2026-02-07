import { useState, useRef } from 'react';
import '../styles/Controls.css';

/**
 * MusicToggle Component
 * Background music player with play/pause control
 * Features: Audio playback, visual feedback, ripple effect
 * Note: Uses a royalty-free romantic background music URL
 */
const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Toggle music playback
  const toggleMusic = () => {
    if (!audioRef.current) {
      // Create audio element on first interaction (browser autoplay policy)
      audioRef.current = new Audio(
        // Local romantic music file
        '/romantic-music.mp3'
      );
      audioRef.current.loop = true;
      audioRef.current.volume = 0.25; // Set to 25% volume for soft background ambiance
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((error) => {
        console.log('Audio playback failed:', error);
      });
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <div className="music-toggle">
      <button
        className={`music-btn ${isPlaying ? 'playing' : ''}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause music' : 'Play romantic music'}
      >
        {isPlaying ? '🔊' : '🔇'}
      </button>
    </div>
  );
};

export default MusicToggle;
