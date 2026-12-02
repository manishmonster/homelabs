# Manish Twayana - Portfolio website

A static website (no build step). Open `index.html` in a browser to preview it.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page content (sections, links, project cards) |
| `style.css` | All design and animation. Mobile CSS is marked `MOBILE RESPONSIVE CSS - STARTS HERE` |
| `script.js` | Interactions: language switch, theme toggle, scroll animations, mobile menu |
| `translations.js` | English and Nepali text. Edit the text between the quotes |
| `images/manish.webp` | Hero photo (transparent cutout) |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Browser tab and phone home-screen icons |

Keep all files in the same folder structure as shown.

## Before you deploy: replace the placeholders

In `index.html`:
- Email: search for `your.email@example.com`
- GitHub, LinkedIn and Resume links: search for `href="#"` in the contact section
- Projects (3 cards): names, descriptions, tech tags, "Live site" and "Code" links, screenshots
- Skills tags, Experience entries and the Designs gallery

In `translations.js`: update the matching Nepali text, for example `proj1`, `job1_m` and `design_note`.

## Deploy (any one of these)

1. **Netlify Drop** (easiest): go to app.netlify.com/drop and drag this folder in.
2. **GitHub Pages**: put these files in a repository, then Settings > Pages > Deploy from branch (main, root).
3. **Cloudflare Pages or Vercel**: connect the repository or upload the folder. Leave the build command empty and the output directory as the root.

The page loads fonts from Google Fonts, so visitors need an internet connection to see them as designed.
