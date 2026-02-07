# 🌹 Rose Day App - Quick Start Guide

## ⚡ Run the App (3 Steps)

1. **Open terminal in project folder**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the app:**
   ```bash
   npm run dev
   ```
4. **Open browser:** Go to `http://localhost:5173`

## 🎨 Quick Customization

### Change the Message

**File:** `src/components/Message.jsx`
**Line:** ~50

Replace the message text with your own heartfelt message.

### Change Colors

**File:** `src/styles/global.css`
**Lines:** 7-12

Modify the color variables:

```css
--rose-primary: #ff6b9d;
--rose-secondary: #c44569;
```

### Add Background Music

**File:** `src/components/MusicToggle.jsx`
**Line:** ~23

Replace the audio URL with your music file:

```jsx
audioRef.current = new Audio("YOUR_MUSIC_URL.mp3");
```

### Set Default Name

**File:** `src/App.jsx`
**Line:** ~19

```jsx
const [name, setName] = useState("Your Name");
```

## 🚀 Deploy Online

### Option 1: Netlify (Easiest)

1. Build: `npm run build`
2. Drag the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)
3. Done! Get your live URL

### Option 2: Vercel

1. Install: `npm install -g vercel`
2. Deploy: `vercel --prod`
3. Follow prompts

### Option 3: GitHub Pages

1. Install: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
3. Update `vite.config.js`:
   ```js
   base: "/rose-day-react/";
   ```
4. Deploy: `npm run deploy`

## 📱 Features Overview

✅ Personalized greeting with name input  
✅ Hidden message reveal with animation  
✅ Interactive rose with heart particles  
✅ Falling rose petals  
✅ Dark/light theme toggle  
✅ Background music player  
✅ Fully responsive design  
✅ Smooth animations

## 🎯 How It Works

1. **Hero Section** - User enters their name (optional)
2. **Message Section** - Click "Open Your Rose" button
3. **Animation** - Rose petals fall from the top
4. **Interactive Rose** - Click the rose for heart particles
5. **Controls** - Toggle theme (🌙/☀️) and music (🔇/🔊)

## 🔧 Common Issues

**Port already in use?**

- Vite will automatically try the next available port
- Check terminal for the actual URL

**Animations laggy?**

- Reduce petal count in `RoseAnimation.jsx` (line 16)
- Change `petalCount` from 15 to 8

**Music not playing?**

- Click the music button AFTER page loads
- Browser autoplay policy requires user interaction

## 📂 File Structure

```
src/
├── components/          # React components
│   ├── Hero.jsx        # Landing section
│   ├── Message.jsx     # Message reveal
│   ├── RoseAnimation.jsx
│   ├── ThemeToggle.jsx
│   └── MusicToggle.jsx
├── styles/             # CSS files
│   ├── global.css      # Main styles
│   └── [component].css # Component styles
└── App.jsx             # Main app
```

## 💡 Pro Tips

1. **Test on mobile** - Use Chrome DevTools mobile view
2. **Optimize images** - If you add images, compress them
3. **Custom domain** - Most hosting platforms support custom domains
4. **Share link** - Send the deployed URL to your loved one!

## 🎨 Design Tokens

**Colors:**

- Rose Primary: `#ff6b9d`
- Rose Secondary: `#c44569`
- Light Background: `#ffeef4`

**Fonts:**

- Display: Playfair Display
- Body: Inter

**Animations:**

- Fast: 0.2s
- Base: 0.3s
- Slow: 0.5s

---

**Need help?** Check the full README.md for detailed documentation.

**Made with ❤️ for Rose Day 2026**
