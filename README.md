# Editing the SPARK website

This version is intentionally plain HTML, CSS, and JavaScript. It does not use React, Node.js, npm, Vite, or generated asset filenames.

## Which file should I edit?

- `index.html` — all wording, links, people, projects, weeks, and FAQ content.
- `styles.css` — UCA colors, fonts, spacing, layout, and responsive design.
- `script.js` — only tab switching, the research explorer, the year/week selectors, and the mobile menu.
- `.nojekyll` — tells GitHub Pages to serve the files directly. Leave it in place.

The comments inside `index.html` mark the major sections. Search for text you see on the page, edit it, save, commit, and push.

## Publish on GitHub Pages

1. Put these four files at the root of the `SPARK` repository. Do not put them inside an `assets` folder.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main**, folder **/(root)**, and save.
5. Wait for the Pages deployment to finish, then open `https://jobair-hossain.github.io/SPARK/`.

No `deploy-pages.yml` workflow is required for this static version.

## If a style or interaction change looks cached

The `<head>` of `index.html` uses `styles.css?v=1` and `script.js?v=1`. After changing CSS or JavaScript, update `v=1` to `v=2` in both references. Normal text edits in `index.html` do not require this.

## Important

Do not edit files named like `assets/index-CpB3nRzg.js`. Those are compiled output from the older React version and are replaced by this source-friendly version.
