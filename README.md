# ✨ A Magical Birthday for Trupti

An interactive, anime-inspired birthday story, built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

### How the experience flows

```
Magical Introduction  →  The Magical World (front page with 4 doors)
                              ├─ I   Little Moments   (photo gallery)
                              ├─ II  Our Story        (childhood timeline)
                              ├─ III Sky of Dreams    (lanterns & wishes)
                              ├─ IV  The Celebration  (cake, wish, fireworks)
                              └─ ✉  The Last Gift     (unlocks after all 4 doors)
                                      → the letter → "One last thing..." → Relive the Magic
```

| Scene | What happens |
|-------|--------------|
| **Magical Introduction** | Moonlit sky, twinkling stars, drifting clouds and petals, cinematic text, then *Enter the Magical World* (music starts here) |
| **The Magical World** | The front page. Four glowing arched doors, each with a tiny animated preview. Clicking a door opens that world with a circular "iris" transition from where she tapped. Opened doors get a ✦ badge |
| **Little Moments** | Polaroid gallery with full-screen viewer (swipe, arrows, keyboard) |
| **Our Story** | Timeline whose glowing line draws itself as you scroll |
| **Sky of Dreams** | Sunset field, rising lanterns, fireflies, and wishes appearing one by one |
| **The Celebration** | Cake with "17" candles, balloons, fairy lights and fireworks. *Make a Birthday Wish* blows out the candles and sends a star into the sky |
| **The Last Gift** | A sealed envelope that stays locked until all four doors are opened. Inside is your letter, then "One last thing..." with your photo and *Relive the Magic* |

Inside each world there's a **Map** button (top-left) and, at the bottom, **Next door** / **Back to the map**. The phone's back button also returns to the map.

---

## 🚀 Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173).
To preview on your **phone**, connect it to the same Wi-Fi and open the `Network:` address that is also printed.

---

## 1. Add your photographs

Put your photos in **`public/photos/`** with these names. No code changes are needed:

| File | Where it appears |
|------|------------------|
| `photo-1.jpg` … `photo-10.jpg` | Photo gallery (Little Moments) |
| `timeline-1.jpg` … `timeline-5.jpg` | Childhood timeline (Our Story) |
| `us-together.jpg` | Final scene (inside The Last Gift) |

Until a photo exists, a soft illustrated placeholder shows in its place, with a small "add photo-3.jpg" note.

- **Different names, `.png` files, or more or fewer photos?** Edit the `src` / `photo` paths in `src/config/birthday.config.js`. Always start the path with `/photos/`.
- **Captions** are set in the same file (`caption: '...'`).
- **Photo shape** in the gallery: `shape: 'portrait' | 'landscape' | 'square' | 'tall'`.
- **Faces cut off?** Add `focus: 'center top'` (or `'center 20%'`, `'left center'` …) to that photo to choose which part stays visible.
- **Keep it fast:** resize photos to about 1600px on the longest side (https://squoosh.app is free).

## 2. Change the birthday messages

Everything personal lives in one file: **`src/config/birthday.config.js`**.

- At the top, `NAME`, `AGE` and `FROM` flow through the entire site.
- `birthdayDate`: the date shown on the intro and footer.
- `intro`, `hub`, `letter`, `gallery`, `timeline`, `dreams`, `celebration`, `finale`: each scene's text.
- `hub.doors`: the title and tagline under each door on the front page.
- `hub.lockLastGift`: `true` keeps the letter locked until every door is opened. Set it to `false` to make it openable any time.
- **Timeline:** add, remove or reorder items in `timeline.milestones`. Each has `when`, `title`, `text` and an optional `photo`.
- **Wishes:** edit the `dreams.wishes` list.

Save the file and the browser updates instantly while `npm run dev` is running.

## 3. Add background music

1. Copy an `.mp3` into **`public/music/`** and name it `birthday-music.mp3`. To use a different name, change `music.src` in the config.
2. Change `music.volume` (0 to 1) if needed.

Music starts when she taps **Enter the Magical World**. Browsers block sound until the visitor interacts, so it can't start earlier. The round button in the top-right corner mutes and unmutes.
With no music file, an original, gentle music-box melody plays instead. Set `fallbackMelody: false` to turn that off.

## 4. Preview the finished site

```bash
npm run build
npm run preview
```

This serves the production build at http://localhost:4173, which is exactly what will go online.

## 5. Deploy it and share the link

### Option A: Netlify Drop (easiest, no account setup)
1. Run `npm run build`. It creates a **`dist`** folder.
2. Go to **https://app.netlify.com/drop** and drag the `dist` folder onto the page.
3. You get a live link right away. Create a free account to keep it permanently and rename it, for example `trupti-birthday.netlify.app` (Site settings → Change site name).

### Option B: Vercel
```bash
npm install -g vercel
vercel
```
Accept the defaults (Vercel detects Vite automatically). Run `vercel --prod` for the final link.

### Option C: GitHub + Netlify/Vercel
Push this folder to a GitHub repository, then use "Import project" on Netlify or Vercel. Every later push redeploys automatically.

> 💡 **Tip:** open the link on your own phone before sending it. Then send it on the morning of 6 December, perhaps with a note: *"Open this when you have a quiet moment, with sound on 🎧"*.

---

## Project structure

```
public/
  photos/            ← your photos go here
  music/             ← your music goes here
src/
  config/birthday.config.js   ← ✏️ all personal content
  scenes/            ← Intro, Hub (front page), Gallery, Timeline, Dreams, Celebration, Gift (Letter + Finale)
  worlds.js          ← door order and transition colours
  components/
    nav/             ← iris transition, Map button, next-door footer
    effects/         ← stars, moon, clouds, petals, fireflies, lanterns, fireworks canvas
    celebration/     ← cake, balloons, fairy lights
    music/           ← music player + mute button
    ui/              ← photo frame, headings, chapter dots
  lib/               ← music-box melody, helpers
```

Made with love. 💝
