# 🎨 CUSTOMIZATION GUIDE

## Quick Edits (No Coding Required)

### Option 1: Use Config File (Recommended)

Edit `src/config.js` - all settings in one place!

```javascript
export const config = {
  defaultName: "Sarah", // Pre-fill name
  message: "Your message here", // Custom message
  colors: {
    rosePrimary: "#ff6b9d", // Main color
  },
  animations: {
    petalCount: 15, // Number of petals
  },
  music: {
    url: "YOUR_MUSIC_URL.mp3", // Background music
    volume: 0.3, // Volume level
  },
};
```

### Option 2: Direct File Editing

## 📝 Change the Message

**File:** `src/components/Message.jsx`

Find this section (around line 50):

```jsx
<p className="message-text">
  {name ? `${name}, ` : ""}
  YOUR MESSAGE HERE
</p>
```

**Example:**

```jsx
<p className="message-text">
  {name ? `${name}, ` : ""}
  You are the most amazing person I know. Your kindness, warmth, and beautiful
  soul inspire me every day. Happy Rose Day! 🌹
</p>
```

## 🎨 Change Colors

**File:** `src/styles/global.css`

Find the `:root` section (lines 7-15):

```css
:root {
  --rose-primary: #ff6b9d; /* Main rose color */
  --rose-secondary: #c44569; /* Darker rose */
  --rose-light: #ffeef4; /* Light background */
  --rose-accent: #ff8fab; /* Accent color */
}
```

**Popular Color Schemes:**

**Classic Red:**

```css
--rose-primary: #e74c3c;
--rose-secondary: #c0392b;
--rose-light: #fadbd8;
```

**Soft Pink:**

```css
--rose-primary: #ffc0cb;
--rose-secondary: #ff69b4;
--rose-light: #fff0f5;
```

**Purple Romance:**

```css
--rose-primary: #9b59b6;
--rose-secondary: #8e44ad;
--rose-light: #f4ecf7;
```

## 👤 Set Default Name

**File:** `src/App.jsx`

Find line 19:

```jsx
const [name, setName] = useState("");
```

Change to:

```jsx
const [name, setName] = useState("Sarah");
```

## 🎵 Add Background Music

**File:** `src/components/MusicToggle.jsx`

Find line 23:

```jsx
audioRef.current = new Audio(
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
);
```

Replace with your music URL:

```jsx
audioRef.current = new Audio("YOUR_MUSIC_URL.mp3");
```

**How to get music URL:**

1. Upload MP3 to Google Drive / Dropbox
2. Get shareable link
3. Use services like [Pixabay Music](https://pixabay.com/music/) (free)

**Adjust volume:**

```jsx
audioRef.current.volume = 0.5; // 50% volume
```

## ✨ Adjust Animations

### Reduce Falling Petals (Better Performance)

**File:** `src/components/RoseAnimation.jsx`

Find line 16:

```jsx
const petalCount = 15;
```

Change to:

```jsx
const petalCount = 8; // Fewer petals
```

### Change Petal Speed

**File:** `src/styles/RoseAnimation.css`

Find the `@keyframes petalFall` section:

```css
@keyframes petalFall {
  /* ... */
}
```

In `RoseAnimation.jsx`, find line 23:

```jsx
duration: 3 + Math.random() * 2, // 3-5 seconds
```

Change to:

```jsx
duration: 5 + Math.random() * 3, // 5-8 seconds (slower)
```

### Disable Animations

**File:** `src/components/RoseAnimation.jsx`

Comment out the petal creation:

```jsx
useEffect(() => {
  if (isActive) {
    // createPetals(); // Disabled
  }
}, [isActive]);
```

## 🖼️ Change Emojis

**Rose Emoji:**

- Find: `🌹`
- Replace with: `💐`, `🌺`, `🌸`, `💝`

**Heart Emoji:**

- Find: `❤️`
- Replace with: `💕`, `💖`, `💗`, `💓`

## 📱 Change Fonts

**File:** `index.html`

Find the Google Fonts link (line 20):

```html
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Playfair+Display:wght@400;700&display=swap"
  rel="stylesheet"
/>
```

**Popular Font Combinations:**

**Modern & Clean:**

```html
<link
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&family=Merriweather:wght@400;700&display=swap"
  rel="stylesheet"
/>
```

Then update `src/styles/global.css`:

```css
--font-primary: "Poppins", sans-serif;
--font-display: "Merriweather", serif;
```

**Elegant & Romantic:**

```html
<link
  href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Cormorant+Garamond:wght@400;700&display=swap"
  rel="stylesheet"
/>
```

## 🎯 Change Button Text

**File:** `src/components/Message.jsx`

Find line 35:

```jsx
<button className="btn btn-primary reveal-btn">
  <span className="rose-icon">🌹</span>
  Open Your Rose
</button>
```

Change to:

```jsx
<button className="btn btn-primary reveal-btn">
  <span className="rose-icon">💝</span>
  Click Here
</button>
```

## 🌙 Default to Dark Theme

**File:** `src/components/ThemeToggle.jsx`

Find line 9:

```jsx
const [isDark, setIsDark] = useState(false);
```

Change to:

```jsx
const [isDark, setIsDark] = useState(true);
```

## 📏 Adjust Spacing

**File:** `src/styles/global.css`

Find the spacing variables (lines 25-30):

```css
--spacing-xs: 0.5rem;
--spacing-sm: 1rem;
--spacing-md: 1.5rem;
--spacing-lg: 2rem;
--spacing-xl: 3rem;
--spacing-xxl: 4rem;
```

Increase for more spacious design:

```css
--spacing-xl: 4rem;
--spacing-xxl: 6rem;
```

## 🎨 Advanced: Custom Gradient

**File:** `src/styles/global.css`

Find line 18:

```css
--gradient-primary: linear-gradient(135deg, #ff6b9d 0%, #c44569 100%);
```

**Try these:**

**Sunset:**

```css
--gradient-primary: linear-gradient(135deg, #ff6b6b 0%, #feca57 100%);
```

**Ocean:**

```css
--gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Rose Gold:**

```css
--gradient-primary: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
```

## 💡 Testing Your Changes

After making changes:

1. **Save the file**
2. **Check the browser** - Vite auto-reloads
3. **If nothing changes:**
   - Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
   - Clear cache
   - Restart dev server: `Ctrl+C` then `npm run dev`

## 🚀 Before Deploying

1. **Test on mobile** - Use Chrome DevTools
2. **Check all animations** - Click everything
3. **Test theme toggle** - Switch between light/dark
4. **Test music** - Ensure it plays
5. **Proofread message** - Check for typos

## 📋 Customization Checklist

- [ ] Changed the message
- [ ] Set default name (optional)
- [ ] Updated colors (optional)
- [ ] Added background music (optional)
- [ ] Tested on desktop
- [ ] Tested on mobile
- [ ] Proofread everything
- [ ] Ready to deploy!

---

**Need more help?** Check README.md for full documentation.
