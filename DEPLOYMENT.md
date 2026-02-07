# 🚀 DEPLOYMENT GUIDE

Complete guide to deploy your Rose Day app online for free.

## 🌐 Deployment Options

### Option 1: Netlify (Recommended - Easiest)

### Option 2: Vercel (Fast & Professional)

### Option 3: GitHub Pages (Free Hosting)

---

## 🎯 Option 1: Netlify Drop (No Account Needed)

**Fastest way - 2 minutes!**

### Steps:

1. **Build the project:**

   ```bash
   npm run build
   ```

   This creates a `dist` folder with your production files.

2. **Go to Netlify Drop:**
   Open [https://app.netlify.com/drop](https://app.netlify.com/drop)

3. **Drag & Drop:**
   Drag the entire `dist` folder onto the page

4. **Done!**
   You'll get a live URL like: `https://random-name-123.netlify.app`

### Custom Domain (Optional):

1. Click "Domain settings"
2. Add your custom domain
3. Follow DNS instructions

---

## 🚀 Option 2: Vercel (CLI Method)

**Professional deployment with CLI**

### Steps:

1. **Install Vercel CLI:**

   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**

   ```bash
   vercel login
   ```

   Follow the prompts to authenticate.

3. **Deploy:**

   ```bash
   vercel --prod
   ```

4. **Follow prompts:**
   - Set up and deploy? `Y`
   - Which scope? (Select your account)
   - Link to existing project? `N`
   - Project name? `rose-day-react`
   - Directory? `./`
   - Override settings? `N`

5. **Done!**
   You'll get a URL like: `https://rose-day-react.vercel.app`

### Vercel Dashboard Method:

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repo (or upload folder)
4. Click "Deploy"

---

## 📦 Option 3: GitHub Pages

**Free hosting on GitHub**

### Prerequisites:

- GitHub account
- Git installed
- Repository created

### Steps:

1. **Install gh-pages:**

   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update `package.json`:**

   Add these lines to `package.json`:

   ```json
   {
     "homepage": "https://YOUR_USERNAME.github.io/rose-day-react",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

   Replace `YOUR_USERNAME` with your GitHub username.

3. **Update `vite.config.js`:**

   ```javascript
   import { defineConfig } from "vite";
   import react from "@vitejs/plugin-react";

   export default defineConfig({
     plugins: [react()],
     base: "/rose-day-react/",
   });
   ```

4. **Initialize Git (if not already):**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

5. **Add GitHub remote:**

   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/rose-day-react.git
   git branch -M main
   git push -u origin main
   ```

6. **Deploy:**

   ```bash
   npm run deploy
   ```

7. **Enable GitHub Pages:**
   - Go to your repo on GitHub
   - Settings → Pages
   - Source: `gh-pages` branch
   - Save

8. **Done!**
   Your site will be live at: `https://YOUR_USERNAME.github.io/rose-day-react`

---

## 🎨 Option 4: Render (Alternative)

1. Go to [render.com](https://render.com)
2. Create new "Static Site"
3. Connect GitHub repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy

---

## 📱 Option 5: Firebase Hosting

### Steps:

1. **Install Firebase CLI:**

   ```bash
   npm install -g firebase-tools
   ```

2. **Login:**

   ```bash
   firebase login
   ```

3. **Initialize:**

   ```bash
   firebase init hosting
   ```

   - Select "Use an existing project" or create new
   - Public directory: `dist`
   - Single-page app: `Yes`
   - GitHub deploys: `No`

4. **Build:**

   ```bash
   npm run build
   ```

5. **Deploy:**
   ```bash
   firebase deploy
   ```

---

## ✅ Pre-Deployment Checklist

Before deploying, make sure:

- [ ] **Test locally** - Run `npm run dev` and test everything
- [ ] **Build successfully** - Run `npm run build` without errors
- [ ] **Preview build** - Run `npm run preview` to test production build
- [ ] **Customize message** - Update your personal message
- [ ] **Add music** - Replace placeholder music URL (optional)
- [ ] **Test on mobile** - Use Chrome DevTools mobile view
- [ ] **Check animations** - Ensure smooth performance
- [ ] **Proofread** - Check for typos in message
- [ ] **Theme toggle works** - Test light/dark themes
- [ ] **Music toggle works** - Test audio playback

---

## 🔧 Troubleshooting

### Build Fails

**Error: `npm run build` fails**

Solution:

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Blank Page After Deploy

**Issue:** Deployed site shows blank page

**Solution 1:** Check base URL in `vite.config.js`

```javascript
// For GitHub Pages
base: "/rose-day-react/";

// For Netlify/Vercel
base: "/";
```

**Solution 2:** Check browser console for errors

- Right-click → Inspect → Console
- Fix any path issues

### Assets Not Loading

**Issue:** Images/fonts not loading

**Solution:** Use relative paths

```javascript
// Bad
src = "/assets/image.png";

// Good
src = "./assets/image.png";
```

### Music Not Playing

**Issue:** Background music doesn't work

**Reasons:**

- Browser autoplay policy (user must interact first)
- Invalid music URL
- CORS issues

**Solution:**

- Host music file with your app
- Use CORS-enabled music URLs
- Ensure user clicks music button

---

## 🎯 Custom Domain Setup

### Netlify:

1. Domain settings → Add custom domain
2. Update DNS records at your registrar
3. Wait for DNS propagation (up to 48 hours)

### Vercel:

1. Project settings → Domains
2. Add domain
3. Update DNS records
4. Automatic SSL certificate

### GitHub Pages:

1. Add `CNAME` file to `public` folder with your domain
2. Update DNS at registrar:
   - Type: `CNAME`
   - Name: `www`
   - Value: `YOUR_USERNAME.github.io`
3. Enable HTTPS in repo settings

---

## 📊 Performance Optimization

Before deploying, optimize:

### 1. Reduce Animation Complexity

**File:** `src/components/RoseAnimation.jsx`

```javascript
const petalCount = 8; // Reduce from 15
```

### 2. Optimize Images

- Compress any images you add
- Use WebP format
- Lazy load images

### 3. Minify Build

Vite automatically minifies, but verify:

```bash
npm run build
# Check dist folder size
```

### 4. Enable Compression

Most platforms (Netlify, Vercel) auto-enable gzip/brotli.

---

## 🔒 Security Best Practices

1. **Don't commit sensitive data**
   - No API keys in code
   - Use environment variables

2. **Update dependencies**

   ```bash
   npm audit
   npm audit fix
   ```

3. **HTTPS only**
   - All platforms provide free SSL
   - Enforce HTTPS in settings

---

## 📈 Analytics (Optional)

### Add Google Analytics:

1. **Get tracking ID** from Google Analytics

2. **Add to `index.html`** (before `</head>`):
   ```html
   <script
     async
     src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"
   ></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag() {
       dataLayer.push(arguments);
     }
     gtag("js", new Date());
     gtag("config", "GA_TRACKING_ID");
   </script>
   ```

---

## 🎉 Post-Deployment

After deploying:

1. **Test the live site**
   - Open in multiple browsers
   - Test on mobile devices
   - Check all features work

2. **Share the link**
   - Copy the URL
   - Send to your loved one
   - Share on social media (optional)

3. **Monitor**
   - Check analytics (if enabled)
   - Watch for errors
   - Update as needed

---

## 🔄 Updating Your Deployed Site

### Netlify Drop:

- Rebuild and drag new `dist` folder

### Vercel:

```bash
vercel --prod
```

### GitHub Pages:

```bash
npm run deploy
```

---

## 💡 Pro Tips

1. **Test before sharing** - Always test the live URL first
2. **Mobile-first** - Most people will view on phones
3. **Short URL** - Use a URL shortener if needed
4. **Screenshot** - Take a screenshot for preview
5. **Backup** - Keep a copy of your code

---

## 📞 Need Help?

**Common Issues:**

- Check the Troubleshooting section above
- Review build logs for errors
- Verify all files are committed (GitHub Pages)
- Clear browser cache

**Platform Documentation:**

- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Pages Docs](https://docs.github.com/en/pages)

---

**Ready to deploy? Pick your platform and follow the steps above!**

**Made with ❤️ for Rose Day 2026**
