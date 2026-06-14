# 💛 Happy Birthday, Yachika

A little static surprise website — confetti, floating hearts, a blow-out cake,
flip-open love notes, your story timeline, and a photo gallery. No server, no
build step. Just open it.

## ▶️ See it instantly
Double-click **`index.html`** (or right-click → Open with your browser).
Click **"Open your surprise"**, turn the sound on, and enjoy.

> Tip: the blow-out cake can use your **microphone** — click "Use my mic to blow"
> and actually blow at the screen. If the mic is blocked, the tap button always works.

---

## ✍️ Make it truly yours (5-minute edits)

Open **`script.js`** — everything personal lives at the top in plain English:

| What | Where in `script.js` |
|------|----------------------|
| Reasons you love her | `LOVE_NOTES` array |
| Your real story / dates | `TIMELINE` array |
| Which photos to show | `PHOTOS` array |

Open **`index.html`** to tweak the big love letter and the final message
(search for "betuu" to find the personal bits).

### Add your photos
Drop images into **`assets/photos/`** named:
```
photo1.jpg  photo2.jpg  photo3.jpg  photo4.jpg  photo5.jpg  photo6.jpg
```
Any missing photo just shows a pretty placeholder, so add as many as you like.

### Add "her song" 🎵
Put an MP3 at **`assets/song.mp3`** and it plays softly when she enters.
(Use a song that means something to you two. The 🔊 button toggles it.)

---

## 🌐 Put it online (free live link via GitHub Pages)

1. Create an **empty** repo at https://github.com/new
   → owner **Surajpadihar**, name **birthday-project**, no README/.gitignore/license.
2. From this folder:
   ```bash
   cd ~/birthday-project
   git init
   git config user.name "Surajpadihar"
   git config user.email "108214638+Surajpadihar@users.noreply.github.com"
   git add -A
   git commit -m "feat: birthday surprise site for Yachika"
   git branch -M main
   git remote add origin git@github.com:Surajpadihar/birthday-project.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source: `main` / root → Save**.
4. After ~1 minute your live link is:
   **https://surajpadihar.github.io/birthday-project/**

Send her that link on her birthday. 🎂💛
