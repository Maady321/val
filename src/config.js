/**
 * CUSTOMIZATION CONFIG
 * Edit this file to personalize your Rose Day app
 * All changes here will be reflected in the app
 */

export const config = {
  // ===================================
  // PERSONALIZATION
  // ===================================

  // Default name (leave empty for user input)
  defaultName: "",

  // Message signature
  signature: "With love and admiration 💕",

  // ===================================
  // HEARTFELT MESSAGE
  // ===================================

  message: `Like a rose that blooms with grace and beauty, you bring color and 
warmth to every moment. Your presence is a gift, your smile a treasure, 
and your heart a garden of kindness. On this Rose Day, I want you to 
know how much you mean to me. You are cherished, valued, and deeply 
appreciated. May your life be filled with love, joy, and endless 
beautiful moments.`,

  // ===================================
  // THEME COLORS
  // ===================================

  colors: {
    rosePrimary: "#ff6b9d",
    roseSecondary: "#c44569",
    roseLight: "#ffeef4",
    roseAccent: "#ff8fab",
    roseDeep: "#8b2e5a",
  },

  // ===================================
  // ANIMATIONS
  // ===================================

  animations: {
    // Number of falling petals (reduce for better performance)
    petalCount: 15,

    // Petal fall duration (seconds)
    petalDuration: { min: 3, max: 5 },

    // Enable/disable animations
    enablePetals: true,
    enableHearts: true,
    enableFloatingRose: true,
  },

  // ===================================
  // MUSIC
  // ===================================

  music: {
    // Background music URL (replace with your own)
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",

    // Volume (0.0 to 1.0)
    volume: 0.3,

    // Auto-loop
    loop: true,
  },

  // ===================================
  // SEO & META
  // ===================================

  meta: {
    title: "Happy Rose Day 🌹 | A Special Message for You",
    description:
      "A premium, romantic Rose Day web experience with heartfelt messages and beautiful animations.",
    author: "Rose Day App",
  },
};

export default config;
