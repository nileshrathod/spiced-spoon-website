# Spiced Spoon — Regina, Saskatchewan

Official static website for **Spiced Spoon**, a newly opening local food business in Regina, Saskatchewan, Canada. Built with React, Vite, TypeScript, and Tailwind CSS for direct static hosting on **GitHub Pages** with zero backend server, zero database, and zero API keys required.

## Official Social Channels

- **Instagram:** [@spicedspoon](https://www.instagram.com/spicedspoon/)
- **Facebook:** [Spiced Spoon](https://www.facebook.com/profile.php?id=61596132060531&sk=photos)

---

## Project Structure

```text
public/
├── 404.html                          # Theme-aware custom 404 page for GitHub Pages
├── favicon.svg                       # Browser favicon derived from the Spiced Spoon emblem
├── robots.txt                        # Search engine indexing rules
├── sitemap.xml                       # Static sitemap
└── images/
    ├── branding/spiced-spoon-logo.svg # Brand logo (swap here to update across site)
    ├── food/                         # Dish and hero photography
    ├── gallery/                      # Gallery photography
    └── promotions/                   # Promotional graphics and launch flyers

src/
├── content/                          # All editable business content lives here
│   ├── siteContent.ts                # Name, copy, contact info, hours, social links
│   ├── menuData.ts                   # Menu categories and dishes
│   ├── galleryData.ts                # Gallery images, titles, alt text, captions
│   └── announcements.ts              # Opening updates and promotional posts
├── components/                       # Modular UI sections (Navbar, Hero, Menu, Gallery, etc.)
├── hooks/useTheme.ts                 # OS theme detection + manual Light/Dark persistence
├── utils/assets.ts                   # GitHub Pages base-path-safe image resolver
└── index.css                         # Theme CSS variables (--ss-*) and Tailwind config
```

---

## Running Locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser.

To run type-checking and build the production static site:

```bash
npm run lint
npm run build
npm run preview
```

---

## How to Update Business Content & Images

Routine updates only require editing files in `src/content/` and placing image files inside `public/images/`:

1. **Menu Items, Descriptions & Prices:** Open `src/content/menuData.ts` and add objects to the `menuItems` array. Leave `price: null` if a dish price is not yet published.
2. **Contact Information & Opening Hours:** Open `src/content/siteContent.ts` and update `contact.streetAddress`, `contact.phone`, `contact.email`, and `contact.openingHours`.
   - Adding `streetAddress` automatically activates a **Get Directions** Google Maps link.
   - Adding `phone` automatically activates a click-to-call (`tel:`) link.
   - Adding `email` automatically activates a client-side `mailto:` inquiry form that opens the visitor's default email app.
3. **Announcements & Promotions:** Open `src/content/announcements.ts` and add entries to `announcements`. Drop promotional graphics into `public/images/promotions/`.
4. **Logo Replacement:** Replace `public/images/branding/spiced-spoon-logo.svg` with your official logo file (or update `logoPath` in `src/content/siteContent.ts` if using `.png` or `.webp`).
5. **Adding Food & Gallery Photographs:**
   - Place optimized images in `public/images/food/` or `public/images/gallery/`.
   - Register each image in `src/content/galleryData.ts` (and set `isPreviewPlaceholder: false` once replaced with official Spiced Spoon photos).
6. **Theme Colours:** Edit the `:root` (light theme) and `.dark` (dark theme) CSS variables at the top of `src/index.css`.

---

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml`, which automatically builds and deploys the `dist/` directory whenever changes are pushed to the `main` branch.

### Setup Steps on GitHub

1. Push this project to your GitHub repository (`main` branch).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow automatically configures Vite's `base` path:
   - If the repository is `<username>.github.io` or has a `public/CNAME` file for a custom domain, `VITE_BASE_PATH` is set to `/`.
   - For a project repository (`https://<username>.github.io/<repo-name>/`), `VITE_BASE_PATH` is automatically set to `/<repo-name>/`.
5. If you configure a custom domain directly in GitHub Pages settings without adding a `public/CNAME` file, update the workflow in `.github/workflows/deploy.yml` so `VITE_BASE_PATH=/`.

---

## Verified vs. Missing Social Media Assets

At the time of initial build, both official social profiles (`instagram.com/spicedspoon/` and `facebook.com/profile.php?id=61596132060531&sk=photos`) restricted automated unauthenticated retrieval (login/bot gates), and no official storefront address, phone number, email, opening hours, or menu prices were publicly indexed.

- **Included as verified:** Business name (`Spiced Spoon`), location (`Regina, Saskatchewan, Canada`), newly opening status, and exact official Instagram and Facebook links.
- **Provided as documented placeholders:** Bespoke SVG emblem (`public/images/branding/spiced-spoon-logo.svg`) and five local editorial preview culinary photographs (`public/images/food/` and `public/images/gallery/`) labeled transparently until replaced with official Spiced Spoon photography. No fake dishes, prices, hours, or addresses were invented.
