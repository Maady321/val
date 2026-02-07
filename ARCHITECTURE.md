# 🌹 Rose Day React App - Component Architecture

## 📐 Component Hierarchy

```
App (Main Container)
│
├── ThemeToggle (Fixed Top-Right)
│   └── Toggle Button (🌙/☀️)
│
├── MusicToggle (Fixed Top-Left)
│   └── Music Button (🔇/🔊)
│
├── Hero Section
│   ├── Title: "Happy Rose Day 🌹"
│   ├── Subtitle: Personalized greeting
│   └── Name Input Field
│
├── Message Section
│   ├── Introduction Text
│   ├── Reveal Button: "Open Your Rose"
│   └── Hidden Message Card
│       ├── Heartfelt Message
│       ├── Decorative Roses (corners)
│       └── Signature
│
└── RoseAnimation
    ├── Falling Petals (triggered on reveal)
    ├── Floating Corner Rose
    └── Interactive Rose (click for hearts)
```

## 🔄 Data Flow

```
App.jsx (State Management)
│
├── name (string)
│   ├── Set by: Hero component
│   └── Used by: Hero, Message
│
└── isAnimationActive (boolean)
    ├── Set by: Message component (on reveal)
    └── Used by: RoseAnimation
```

## 🎯 Component Responsibilities

### App.jsx

**Role:** Main orchestrator  
**State:**

- `name` - User's personalized name
- `isAnimationActive` - Animation trigger

**Renders:**

- All child components
- Passes props down

---

### Hero.jsx

**Role:** Landing section  
**Props:**

- `name` (string) - Current name value
- `setName` (function) - Update name

**Features:**

- Animated title
- Floating emoji
- Name input field

**Styling:** `Hero.css`

---

### Message.jsx

**Role:** Message reveal section  
**Props:**

- `name` (string) - For personalization
- `onReveal` (function) - Callback on reveal

**State:**

- `isRevealed` (boolean) - Message visibility

**Features:**

- Introduction text
- Reveal button
- Hidden message card
- Glassmorphism effect

**Styling:** `Message.css`

---

### RoseAnimation.jsx

**Role:** Interactive animations  
**Props:**

- `isActive` (boolean) - Trigger animations

**State:**

- `petals` (array) - Active falling petals
- `hearts` (array) - Active heart particles

**Features:**

- Falling petal animation
- Interactive rose
- Heart particle explosion
- Floating corner rose

**Styling:** `RoseAnimation.css`

---

### ThemeToggle.jsx

**Role:** Theme switcher  
**Props:** None

**State:**

- `isDark` (boolean) - Current theme

**Features:**

- Toggle button
- CSS variable updates
- Smooth transitions

**Styling:** `Controls.css`

---

### MusicToggle.jsx

**Role:** Music player  
**Props:** None

**State:**

- `isPlaying` (boolean) - Playback status

**Refs:**

- `audioRef` - Audio element reference

**Features:**

- Play/pause control
- Visual feedback
- Ripple effect

**Styling:** `Controls.css`

---

## 🎨 Styling Architecture

### Global Styles (global.css)

```
Design Tokens
├── Colors (CSS variables)
├── Typography (fonts, sizes)
├── Spacing (scale)
├── Shadows
├── Border Radius
└── Transitions

Utilities
├── Container
├── Text alignment
├── Gradient text
├── Glass card
└── Buttons

Animations
├── fadeIn
├── fadeInScale
├── float
├── pulse
└── shimmer
```

### Component Styles

Each component has its own CSS file:

- `Hero.css` - Hero section specific
- `Message.css` - Message section specific
- `RoseAnimation.css` - Animation specific
- `Controls.css` - Toggle buttons specific

---

## 🔄 User Interaction Flow

```
1. Page Load
   └── Hero animates in
   └── Floating rose starts

2. User enters name (optional)
   └── Updates state in App
   └── Passed to Hero and Message

3. User scrolls to Message section
   └── Sees introduction
   └── Sees "Open Your Rose" button

4. User clicks reveal button
   └── Message.isRevealed = true
   └── Calls onReveal callback
   └── App.isAnimationActive = true
   └── Message card animates in
   └── Petals start falling

5. User clicks interactive rose
   └── Heart particles explode
   └── Random positions
   └── Fade out after 3s

6. User toggles theme (anytime)
   └── ThemeToggle.isDark toggles
   └── CSS variables update
   └── Smooth transition

7. User toggles music (anytime)
   └── MusicToggle.isPlaying toggles
   └── Audio plays/pauses
   └── Ripple effect shows
```

---

## 🎯 Event Handlers

### Hero Component

```jsx
onChange={(e) => setName(e.target.value)}
```

Updates name state when user types

### Message Component

```jsx
onClick = { handleReveal };
```

Reveals message and triggers animations

### RoseAnimation Component

```jsx
onClick={createHearts}
onKeyPress={(e) => {...}}
```

Creates heart particles on click/enter

### ThemeToggle Component

```jsx
onClick={() => setIsDark(!isDark)}
```

Toggles theme state

### MusicToggle Component

```jsx
onClick = { toggleMusic };
```

Plays/pauses background music

---

## 🎨 CSS Architecture

### Design System Approach

```
global.css (Foundation)
    ↓
Component CSS (Specific)
    ↓
Inline Styles (Dynamic)
```

### CSS Variables (Theme Support)

```css
:root {
  --rose-primary: #ff6b9d;
  --rose-secondary: #c44569;
  /* ... more variables */
}
```

Updated dynamically by ThemeToggle:

```jsx
document.documentElement.style.setProperty("--rose-primary", newColor);
```

---

## 🔧 State Management

### App-level State

```jsx
const [name, setName] = useState("");
const [isAnimationActive, setIsAnimationActive] = useState(false);
```

### Component-level State

```jsx
// Message.jsx
const [isRevealed, setIsRevealed] = useState(false);

// ThemeToggle.jsx
const [isDark, setIsDark] = useState(false);

// MusicToggle.jsx
const [isPlaying, setIsPlaying] = useState(false);

// RoseAnimation.jsx
const [petals, setPetals] = useState([]);
const [hearts, setHearts] = useState([]);
```

---

## 🎯 Props Flow

```
App
├── name → Hero (read/write)
├── name → Message (read)
├── onReveal ← Message (callback)
└── isAnimationActive → RoseAnimation (read)
```

---

## 🎨 Animation System

### CSS Animations (global.css)

```css
@keyframes fadeIn { ... }
@keyframes fadeInScale { ... }
@keyframes float { ... }
@keyframes pulse { ... }
```

### JavaScript Animations (RoseAnimation.jsx)

```javascript
// Falling petals
createPetals() {
  // Random position, delay, duration
  // Auto-cleanup after animation
}

// Heart particles
createHearts(event) {
  // Circular explosion pattern
  // Auto-cleanup after 3s
}
```

---

## 🔄 Lifecycle Hooks

### useEffect (RoseAnimation.jsx)

```jsx
useEffect(() => {
  if (isActive) {
    createPetals();
  }
}, [isActive]);
```

Triggers petal animation when message revealed

### useEffect (ThemeToggle.jsx)

```jsx
useEffect(() => {
  // Update CSS variables
}, [isDark]);
```

Applies theme changes

### useRef (MusicToggle.jsx)

```jsx
const audioRef = useRef(null);
```

Persists audio element across renders

---

## 📦 Component Exports

All components use default exports:

```jsx
export default Hero;
export default Message;
export default RoseAnimation;
export default ThemeToggle;
export default MusicToggle;
```

Imported in App.jsx:

```jsx
import Hero from "./components/Hero";
import Message from "./components/Message";
// ... etc
```

---

## 🎯 Accessibility Features

### Semantic HTML

```jsx
<section className="hero">
<button className="btn">
<input type="text">
```

### ARIA Labels

```jsx
aria-label="Enter your name for personalization"
aria-label="Click to reveal your special message"
aria-label="Click the rose for a surprise"
```

### Keyboard Navigation

```jsx
tabIndex={0}
onKeyPress={(e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    // Handle interaction
  }
}}
```

### Focus States

```css
*:focus-visible {
  outline: 3px solid var(--rose-primary);
}
```

---

## 🚀 Performance Optimizations

### Animation Cleanup

```jsx
setTimeout(() => {
  setPetals([]); // Clear after animation
}, 6000);
```

### Conditional Rendering

```jsx
{
  !isRevealed && <button>...</button>;
}
{
  isActive && <div>...</div>;
}
```

### CSS Transitions

```css
transition: all var(--transition-base);
```

Hardware-accelerated transforms

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  animation-duration: 0.01ms !important;
}
```

---

## 🎨 Design Patterns

### Container/Presentational

- App.jsx - Container (state management)
- Components - Presentational (UI rendering)

### Composition

```jsx
<App>
  <ThemeToggle />
  <MusicToggle />
  <Hero />
  <Message />
  <RoseAnimation />
</App>
```

### Controlled Components

```jsx
<input value={name} onChange={setName} />
```

### Callback Props

```jsx
<Message onReveal={handleMessageReveal} />
```

---

## 📊 Component Metrics

| Component     | Lines | Props | State | Hooks |
| ------------- | ----- | ----- | ----- | ----- |
| App           | 40    | 0     | 2     | 1     |
| Hero          | 35    | 2     | 0     | 0     |
| Message       | 60    | 2     | 1     | 1     |
| RoseAnimation | 120   | 1     | 2     | 1     |
| ThemeToggle   | 40    | 0     | 1     | 1     |
| MusicToggle   | 50    | 0     | 1     | 1     |

**Total:** 345 lines of React code

---

## 🎯 Key Takeaways

1. **Modular Design** - Each component has single responsibility
2. **State Management** - Minimal, efficient state
3. **Props Flow** - Clear parent-to-child communication
4. **Styling** - Modular CSS with global design system
5. **Animations** - Mix of CSS and JS for best performance
6. **Accessibility** - WCAG compliant throughout
7. **Performance** - Optimized renders and cleanup

---

**This architecture ensures:**

- ✅ Easy to understand
- ✅ Easy to maintain
- ✅ Easy to customize
- ✅ Performant
- ✅ Accessible
- ✅ Scalable

---

**Made with ❤️ for Rose Day 2026**
