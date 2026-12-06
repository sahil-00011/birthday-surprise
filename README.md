# ✨ Romantic Interactive Birthday Website for Her 💖

A soft, dreamy, and aesthetic single-page birthday experience crafted with love.

---

## 🌸 What’s Included

1. **Hero Welcome Section**
   - Elegant headline: *"Happy Birthday, [Her Name]!"* with gradient shimmer
   - Romantic animated badge & subtitle
   - *"Open Your Surprise"* button with smooth scroll & celebratory confetti
   - Floating music player with spinning vinyl disc & gentle audio indicator

2. **Our Memories (Polaroid Photo Gallery)**
   - 6 Polaroid-style cards with washi tape styling and realistic tilt
   - Hover zoom & straightens on mouse/touch
   - Interactive Lightbox: clicking any photo opens an aesthetic memory view with date, caption, story, and a *"Send Love ❤️"* button that bursts floating hearts!

3. **"Reasons I Love You" (3D Flip Cards)**
   - 6 interactive flip cards with wax seal pattern covers
   - Clicking a card triggers a smooth 3D flip revealing a sweet reason, custom icon, and sparkle sound
   - Dynamic tracker: *"Discovered: X / 6 Reasons"* with progress bar
   - Quick controls: *"Flip All Cards"* and *"Flip Back"*

4. **Heartfelt Birthday Letter (Interactive Wax Seal)**
   - Vintage parcel envelope with postage stamp and wax seal
   - Clicking the wax seal breaks the seal and gracefully unfolds a stationery letter on textured paper
   - Authentic cursive calligraphy signature from `[Your Name]`

5. **Interactive Birthday Cake & Candle Blowing**
   - Cute multi-tier illustrated birthday cake with 3 lit candles & flickering flames
   - *"Make a Wish & Blow Out the Candles"* button
   - Realistic smoke puff animations drifting up from wicks + synthesized whoosh sound
   - Extinguishes flames, triggers a celebratory multi-colored confetti shower, and reveals a final sweet birthday blessing modal with a *"Relight the Candles"* button!

6. **Ambient Background & Music**
   - Floating pastel pink hearts and twinkling gold stars on HTML5 canvas
   - Interactive pointer trail: moving cursor or touching creates sparkling mini-bursts
   - **Zero-Setup Audio**: Has a built-in dreamy romantic music box / lullaby synthesizer (Web Audio API) that works straight out of the box with **no external files needed**! If you provide your own MP3 file, it automatically plays your custom song.

---

## 📁 File Structure

You have two ready-to-use versions:

- **Clean Structured Version** (recommended for hosting or project editing):
  - `index.html`: The semantic HTML layout
  - `style.css`: All romantic styling, responsive rules, and animations
  - `script.js`: Easy-to-edit `CONFIG` object, interactions, audio, and canvas FX
- **Single-File Standalone Version**:
  - `birthday_standalone.html`: Everything bundled in 1 file. You can simply double-click it in any browser or email/AirDrop it directly to her!

---

## ⚡ How to Customize in 2 Minutes

Open `script.js` (or search for `const CONFIG = {` near the bottom of `birthday_standalone.html`) and edit:

### 1. Her Name and Your Name
```javascript
herName: "Sarah",       // Replace with her name
yourName: "Alex",       // Replace with your name
birthdayDate: "November 28",
celebrationYear: "2026",
```

### 2. Adding Your Own Photos
Inside `memories: [ ... ]`, you will find 6 photo items. Replace the `imageUrl` with a link to your photo or a local image path:
```javascript
{
  imageUrl: "photos/our_first_date.jpg", // or web URL
  caption: "Where it all began ✨",
  date: "Spring Evening",
  story: "I still remember the butterflies in my stomach...",
  tilt: "-3deg"
}
```

### 3. Personalizing the "Reasons I Love You"
Inside `reasons: [ ... ]`, customize the 6 cards:
```javascript
{
  number: "Reason #1",
  coverTitle: "Your Radiant Smile",
  emoji: "🌟",
  revealedTitle: "The Way You Light Up A Room",
  text: "Your smile has this effortless warmth that can melt away my longest days..."
}
```

### 4. Customizing the Birthday Letter
Inside `letter: { ... }`:
```javascript
letter: {
  greeting: "Dearest",
  paragraphs: [
    "Happy Birthday to the most extraordinary person in my life.",
    "Write your personal love letter here...",
    "Every sentence can be completely tailored to your story."
  ],
  closing: "With all my love, always and forever,"
}
```

### 5. Adding Your Favorite Romantic Song (Optional)
If you have an MP3 file (e.g. `our-song.mp3`):
```javascript
music: {
  audioUrl: "our-song.mp3", 
  trackTitle: "Our Song - Artist Name"
}
```
*Note: If you leave `audioUrl: ""` empty, the website will play an enchanting romantic music-box melody automatically!*

---

## 🎨 Changing Color Themes (Optional)

If her favorite colors are **Lavender and Midnight Blue** instead of pastel pink, open `style.css` and update the top CSS variables:
```css
:root {
  --color-primary: #8b5cf6;        /* Soft Lavender / Violet */
  --color-primary-light: #ede9fe;  /* Pastel Lilac */
  --color-primary-dark: #1e1b4b;   /* Midnight Blue */
  --color-accent-gold: #fbbf24;    /* Gold */
  /* ... */
}
```

---

## 🚀 How to Share it with Her

### Option 1: Send as a Single File
Send `birthday_standalone.html` to her via WhatsApp, Telegram, AirDrop, or Email. She can double-click it to open in Safari, Chrome, Edge, or on Android/iPhone!

### Option 2: Free 1-Click Hosting (Custom URL)
1. **Netlify Drop**: Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag-and-drop the `e:\babie` folder. In 10 seconds you'll have a live link like `https://happy-birthday-sarah.netlify.app`!
2. **GitHub Pages**: Push this repo to GitHub and enable GitHub Pages in Settings.
3. **Vercel**: Deploy with `npx vercel` or import the GitHub repository.

---

Made with endless love! 🎂✨💖
