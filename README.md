# Azka Emo — Portfolio Website

A 5-page portfolio site: `index.html`, `academic.html`, `experience.html`,
`skill.html`, `project.html`. All pages share `assets/style.css` and
`assets/main.js`, and link to each other through the top navigation bar
(with dropdown submenus) — that's the "clickable, multi-page" system.

## How to add your photos

1. Put your image files inside the `images/` folder (already created).
   Suggested names:
   - `images/profile.jpg` — hero photo on the home page
   - `images/thesis-1.jpg`, `images/thesis-2.jpg`, `images/thesis-3.jpg` —
     documentation photos inside the Thesis detail popup on the Academic page
   - project/research documentation photos inside each card's detail popup
     on the Research & Honors page

2. Open the HTML file in any text editor (Notepad, TextEdit, VS Code…)
   and find the placeholder block — search for the word `PHOTO SLOT`.
   You'll see something like:

   ```html
   <div class="photo-slot photo-slot--round" style="width:100%;">
     <div class="ph-inner">...</div>
   </div>
   ```

3. Replace it with an `<img>` tag pointing at your file, e.g.:

   ```html
   <div class="photo-slot photo-slot--round photo-slot--filled" style="width:100%;">
     <img src="images/profile.jpg" alt="Azka Emo">
   </div>
   ```

   For the rectangular documentation photo slots inside the detail popups
   on `academic.html` and `project.html`, do the same but use
   `photo-slot--rect` instead of `photo-slot--round`.

## How to view it

Just double-click `index.html` — it opens in your browser and every nav
link, dropdown, and page-to-page link already works locally.

## How to publish it online (optional, free)

The easiest option: drag the whole folder onto **https://app.netlify.com/drop**
— it gives you a live link in seconds. GitHub Pages is another free option
if you already use GitHub.
