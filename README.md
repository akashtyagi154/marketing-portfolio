# Akash Tyagi — Digital Marketing Portfolio (`v1.0.1`)

A fast, zero-dependency, GitHub Pages-ready portfolio website tailored for **Google Local Search (Google Ads + GBP / Local SEO)** and **WhatsApp Lead Generation**.

## Repository Structure

```text
.
├── index.html        # Semantic HTML5, SEO meta, JSON-LD schema, GA4 hook
├── styles.css        # Responsive layout & design tokens (WCAG AA+)
├── script.js         # Mobile nav, work filter, UTM pass-through, form handler
├── assets/           # Headshot, OG preview image, case study screenshots
├── CHANGELOG.md      # Semantic version history
├── .gitignore        # Local OS/editor ignores
└── README.md         # Setup & GitHub Pages deployment guide
```

## Remaining Optional Customization

- Add your LinkedIn URL in `index.html` and uncomment the link block in the About section.
- Replace `[Add Verified Metric]` slots in the Sample Work section once your Week 1 audits are complete.
- Place `headshot.jpg` and `og-image.png` inside `assets/` and uncomment the `og:image` meta tag.
- Uncomment the GA4 snippet in `index.html` and replace `G-XXXXXXXXXX` with your Measurement ID.

## Deploy to GitHub Pages

1. Create a new public repository named **`marketing-portfolio`** under `https://github.com/akashtyagi154`.
2. Extract this folder and run:

```bash
git init
git add .
git commit -m "feat: personalized digital marketing portfolio v1.0.1"
git tag -a v1.0.1 -m "Release v1.0.1"
git branch -M main
git remote add origin https://github.com/akashtyagi154/marketing-portfolio.git
git push -u origin main --tags
```

3. In GitHub, open **Settings > Pages**.
4. Under **Build and deployment > Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
5. Your site will be live at `https://akashtyagi154.github.io/marketing-portfolio/`.

## Versioning

- `PATCH` (`1.0.1`): copy updates, contact details, small style tweaks, bug fixes.
- `MINOR` (`1.1.0`): new case studies, features (Formspree, ROI calculator), SEO additions.
- `MAJOR` (`2.0.0`): full redesign or structural change.
