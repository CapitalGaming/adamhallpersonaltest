# ADAMHALL — starter website

A multi-page personal website built with plain HTML, CSS and JavaScript.

## Open it
1. Unzip the folder.
2. Open `index.html` in a browser.
3. For a local development server, open a terminal in this folder and run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Pages
- `index.html` — homepage and introduction
- `interests.html` — interests
- `music.html` — listening room (add your own playlist embed)
- `projects.html` — projects
- `writings.html` — writing collection
- `writings/article-template.html` — duplicate this for each new article

## Add your portrait
The hero currently uses a CSS placeholder. When you have your portrait:
1. Put a transparent PNG or WebP cutout in `assets/`, for example `assets/adam-cutout.png`.
2. In `index.html`, replace the `<div class="portrait-placeholder"...>` block with:
   `<img class="portrait-image" src="assets/adam-cutout.png" alt="Adam Harith">`
3. Add this CSS rule to `style.css`:
   `.portrait-image { width:100%; height:100%; object-fit:contain; object-position:center bottom; }`
   Adjust the hero portrait height and image positioning if needed.

## Add a writing
1. Copy `writings/article-template.html` and rename it, e.g. `writings/why-i-write.html`.
2. Edit its title, category, date, reading time and article content.
3. Add a link/card to the new file inside `writings.html`, for example:
   ```html
   <a class="writing-card" href="writings/why-i-write.html">
     <span class="eyebrow">REFLECTION · 4 MIN READ</span>
     <h2>Why I write</h2>
     <p>A short description of the piece.</p>
   </a>
   ```
   You can style `.writing-card` using the existing `.interest-row` styles or create your own.

## Add a Spotify playlist
1. Open the playlist in Spotify.
2. Choose Share → Embed playlist.
3. Copy the iframe embed code.
4. Replace the `.embed-placeholder` block in `music.html` with the iframe.
5. Give the iframe `width="100%"`, `height="352"` and `allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"`.

## Add a project
Add a project card inside `projects.html` with a title, short description, category/status, image and link if available. Keep project screenshots in `assets/`.

## Notes
- The theme toggle remembers the selected light/dark theme in the browser.
- The mobile menu collapses on smaller screens.
- The site uses Google Fonts, so those fonts require an internet connection. System fallbacks are included.
- No analytics, tracking scripts, accounts or backend are included.
- Before publishing publicly, review any personal details and links you add.
