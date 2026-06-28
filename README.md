# Russian with Elena 🪆

A colourful, beginner-friendly web app for learning Russian basics with Elena —
the best Russian teacher there can be. 💛

Tap any card to hear the word spoken aloud (using your device's built-in Russian
text-to-speech voice). Every card shows:

- 🇷🇺 the **Russian** word (Cyrillic)
- 🔤 a **romanised** pronunciation (so you can read it before you know the alphabet)
- 🇬🇧 the **English** meaning

## Lessons included

- **Counting** — 0 to 20, plus the bigger round numbers (30, 40 … 100, 1000)
- **Days of the week** — понедельник … воскресенье
- **Months of the year** — январь … декабрь

## Running it locally

It's a plain static site — no build step, no dependencies. Just open `index.html`
in a browser, or serve the folder:

```bash
# Python (already on most Macs)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying to youraccentcoach.com/elena-russian

The whole site is three files (`index.html`, `styles.css`, `app.js`) plus this
README. All asset paths are **relative**, so it works under any sub-folder.

- **WordPress / cPanel:** upload the files into a folder named `elena-russian`
  in your site's web root (e.g. `public_html/elena-russian/`).
- **Netlify / Vercel / GitHub Pages:** connect this repo and set the publish
  directory to the project root. Map the path/domain to `/elena-russian`.

## A note on audio

Audio uses the browser's **Web Speech API**, which relies on a Russian voice
being installed on the device. Most modern phones and computers have one (or can
add one in Text-to-Speech / Accessibility settings). If none is found, the app
shows a gentle warning. Later, this can be upgraded to recorded audio — ideally
in Elena's own voice.

---

Made with care for learning Russian. Учим русский! 🎉
