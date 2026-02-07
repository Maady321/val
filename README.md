# 🌹 Rose Day React App

A premium, romantic one-page web application built for Rose Day. Modern, classy, and emotionally warm design with smooth animations and interactive elements.

## ✨ Features

- **Personalized Hero Section** - Greeting with optional name customization
- **Hidden Message Reveal** - Heartfelt message with smooth reveal animation
- **Interactive Rose Animation** - Click-to-interact rose with heart particles and falling petals
- **Theme Toggle** - Switch between light and romantic dark themes
- **Background Music** - Optional romantic background music player
- **Fully Responsive** - Mobile-first design that works on all devices
- **Accessibility-Friendly** - Proper ARIA labels, keyboard navigation, and contrast ratios

## 🛠 Tech Stack

- **React 18** - Modern functional components with hooks
- **Vite** - Lightning-fast build tool and dev server
- **Vanilla CSS** - Custom CSS with CSS variables for theming
- **No heavy frameworks** - Lightweight and performant

## 📁 Project Structure

```
rose-day-react/
├── src/
│   ├── components/
│   │   ├── Hero.jsx              # Landing section with personalization
│   │   ├── Message.jsx            # Message reveal section
│   │   ├── RoseAnimation.jsx      # Interactive rose with particles
│   │   ├── ThemeToggle.jsx        # Dark/light theme switcher
│   │   └── MusicToggle.jsx        # Background music player
│   ├── styles/
│   │   ├── global.css             # Design tokens and utilities
│   │   ├── Hero.css               # Hero section styles
│   │   ├── Message.css            # Message section styles
│   │   ├── RoseAnimation.css      # Animation styles
│   │   └── Controls.css           # Toggle button styles
│   ├── App.jsx                    # Main app component
│   └── main.jsx                   # React entry point
├── index.html                     # HTML template with SEO
├── package.json                   # Dependencies
└── vite.config.js                 # Vite configuration
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**

   ```bash
   cd rose-day-react
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start development server:**

   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - The app will be available at `http://localhost:5173` (or next available port)
   - The terminal will show the exact URL

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization Guide

### 1. Personalize the Message

Edit `src/components/Message.jsx` and modify the message text:

```jsx
<p className="message-text">
  {name ? `${name}, ` : ""}
  Your custom heartfelt message goes here...
</p>
```

### 2. Change Default Name

In `src/App.jsx`, set a default name:

```jsx
const [name, setName] = useState("Your Name Here");
```

### 3. Update Color Scheme

Edit `src/styles/global.css` and modify the CSS variables:

```css
:root {
  --rose-primary: #ff6b9d; /* Main rose color */
  --rose-secondary: #c44569; /* Secondary rose color */
  --rose-light: #ffeef4; /* Light background */
  /* ... more colors */
}
```

### 4. Change Background Music

Edit `src/components/MusicToggle.jsx` and replace the audio URL:

```jsx
audioRef.current = new Audio("YOUR_MUSIC_URL_HERE.mp3");
```

**Recommended royalty-free music sources:**

- [Pixabay Music](https://pixabay.com/music/)
- [Free Music Archive](https://freemusicarchive.org/)
- [YouTube Audio Library](https://www.youtube.com/audiolibrary)

### 5. Adjust Animations

Modify animation timings in respective CSS files:

- `src/styles/global.css` - Global animations
- `src/styles/RoseAnimation.css` - Petal and heart animations

## 🌐 Deployment Guide

### Deploy to Netlify

1. **Install Netlify CLI:**

   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project:**

   ```bash
   npm run build
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod --dir=dist
   ```

### Deploy to GitHub Pages

1. **Install gh-pages:**

   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to `package.json`:**

   ```json
   {
     "homepage": "https://yourusername.github.io/rose-day-react",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update `vite.config.js`:**

   ```js
   export default defineConfig({
     plugins: [react()],
     base: "/rose-day-react/",
   });
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

### Deploy to Vercel

1. **Install Vercel CLI:**

   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

## 🎯 Component Overview

### Hero Component

- Displays main greeting with animated title
- Optional name input for personalization
- Floating rose emoji with animation

### Message Component

- Introduction text
- "Open Your Rose" reveal button
- Hidden message card with glassmorphism effect
- Decorative corner roses

### RoseAnimation Component

- Falling petal animation (triggered on message reveal)
- Interactive rose with click-to-create heart particles
- Floating corner rose with continuous animation

### ThemeToggle Component

- Switches between light and dark romantic themes
- Updates CSS variables dynamically
- Smooth transition effects

### MusicToggle Component

- Background music playback control
- Visual feedback with ripple effect
- Volume set to 30% for ambient experience

## 🎨 Design Philosophy

- **Premium Quality** - No generic templates, custom-designed components
- **Emotional Warmth** - Soft gradients, romantic color palette
- **Modern & Classy** - Glassmorphism, smooth animations, clean typography
- **Performance First** - Optimized animations, lazy loading, minimal dependencies
- **Accessibility** - WCAG compliant, keyboard navigation, screen reader friendly

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Troubleshooting

**Issue: Animations not smooth on mobile**

- Reduce animation complexity in `RoseAnimation.css`
- Decrease petal count in `RoseAnimation.jsx`

**Issue: Music not playing**

- Check browser autoplay policies
- Ensure audio URL is accessible
- User interaction required before playback

**Issue: Theme toggle not working**

- Clear browser cache
- Check console for CSS variable errors

## 📄 License

This project is open source and available for personal use.

## 💝 Credits

- Design & Development: Premium Rose Day App
- Fonts: Google Fonts (Inter, Playfair Display)
- Icons: Native emoji

---

**Made with ❤️ for Rose Day 2026**
