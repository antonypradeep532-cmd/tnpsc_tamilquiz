# TNPSC TamilQuiz Website

## Files
- `index.html` — Home page
- `pyq.html` — Previous Year Questions library
- `style.css` — Shared responsive styles
- `script.js` — Home page quiz and mobile navigation
- `pyq.js` — PYQ filters/search
- `tnpsc-tamilquiz-logo.png` — Branding logo

## Publish on GitHub Pages
1. Create a GitHub repository.
2. Upload all these files to the repository root.
3. In repository **Settings → Pages**, select **Deploy from a branch**.
4. Select `main` branch and `/ (root)` folder, then Save.
5. Open the URL shown by GitHub Pages.

## Adding actual PYQ PDFs
Create a folder named `papers` in the repository. Upload your PDFs there. In `pyq.js`, replace the relevant `href` value (for example `papers/group4-2025-general-tamil.pdf`) with the exact file path. The currently listed PYQ cards are starter placeholders, not verified official papers.
