# Spiced Spoon — Regina, Saskatchewan

Official static website and browser-based Content Studio (`/admin`) for **Spiced Spoon**, a newly opening local food business in Regina, Saskatchewan, Canada. Built with React, Vite, TypeScript, and Tailwind CSS for direct static hosting on **GitHub Pages** with zero backend server, zero database, and zero API keys.

## Official Social Channels

- **Instagram:** [@spicedspoon](https://www.instagram.com/spicedspoon/)
- **Facebook:** [Spiced Spoon](https://www.facebook.com/profile.php?id=61596132060531&sk=photos)

---

## Project Structure

```text
public/
├── .nojekyll                          # Disables Jekyll processing on GitHub Pages
├── 404.html                           # Theme-aware 404 page + /admin SPA redirect for GitHub Pages
├── CNAME                              # Custom domain record (spicedspoon.krusone.com)
├── favicon.svg                        # Browser favicon derived from the Spiced Spoon emblem
├── robots.txt                         # Search engine indexing rules
├── sitemap.xml                        # Static sitemap for https://spicedspoon.krusone.com/
└── images/
    ├── branding/spiced-spoon-logo.svg # Brand logo
    ├── food/                          # Dish and hero photography
    ├── gallery/                       # Gallery photography
    └── promotions/                    # Promotional graphics

src/
├── admin/                             # /admin Content Studio entry screen & 14-section dashboard
├── components/                        # Public website sections & PDF/Lightbox viewers
├── content/
│   ├── publishedSiteConfig.json       # Optional repo-level published snapshot (from ZIP export)
│   ├── defaultSiteConfig.ts           # Default verified configuration
│   ├── themePresets.ts                # Light, Dark, Warm Cream, Elegant, Modern Minimal presets
│   ├── siteContent.ts                 # Verified business info & copy
│   ├── menuData.ts                    # Default menu categories & items
│   ├── galleryData.ts                 # Default gallery entries
│   └── announcements.ts               # Default announcements
├── context/SiteContentContext.tsx     # Draft/published state, theme CSS tokens, JSON & ZIP export
├── hooks/useLocalMediaUrl.ts          # Resolves static public/ paths and local IndexedDB uploads
└── utils/
    ├── assets.ts                      # GitHub Pages BASE_URL asset resolver
    ├── configValidation.ts            # JSON import schema & URL/email validation
    ├── localMediaStore.ts             # Browser IndexedDB store for draft image & PDF uploads
    └── zipBuilder.ts                  # Pure TypeScript ZIP packager for GitHub Pages deployment
```

---

## Using the Admin Panel (`/admin`)

Open `/admin` directly or click **Admin Login** in the website footer.

### Admin Capabilities
1. **Dashboard**: Overview of menu, PDF, gallery, events, announcements, and active theme status.
2. **Theme Settings**: Visual theme selector (`Light`, `Dark`, `Warm Cream`, `Elegant`, `Modern Minimal`) plus custom primary/secondary/accent/background/text colors, button/card/header/footer styles, **Save Theme**, **Preview Theme**, and **Reset to Default**.
3. **Homepage Settings**: Edit hero heading, subtitle, description, image, CTAs, promotional & opening banners, featured menu/event highlights, About copy, and footer summary.
4. **Menu Management**: Add, rename, reorder, and delete categories and menu items with descriptions, optional prices, photos, vegetarian/non-vegetarian indicators, availability toggles, and featured flags.
5. **PDF Menu Management**: Upload `.pdf` menus, preview inline or in a new tab, edit display names/descriptions, reorder, replace, remove, and mark current featured PDF.
6. **Photo Gallery Management**: Multi-image upload (JPG/JPEG/PNG/WebP), preview queue, album organization, captions, alt text, reordering, featured selection, replacement, and deletion.
7. **Events Management & Announcements**: Create, edit, feature, publish/unpublish, and delete events and announcements with optional images and links.
8. **Business, Social, Contact & Website Settings**: Manage business name, logo, verified address, phone, email, opening hours, Google Maps link, Instagram, Facebook, YouTube, extra social links, SEO title/description, and visitor light/dark toggle behaviour.
9. **Import & Export / Publishing Workflow**:
   - **Browser Drafts & Local Preview**: Edits saved in `/admin` persist immediately in this browser (`localStorage` + `IndexedDB`) for previewing.
   - **Permanent Live Publishing on GitHub Pages**: Open **Import and Export → Download Deployment Package (.zip)**, extract the archive into your repository root (updating `src/content/publishedSiteConfig.json` and adding uploaded images/PDFs into `public/`), and commit/push to `main`.

### Security Note for Static Hosting
Because GitHub Pages serves static files with no backend server or authentication service, browser-only admin controls cannot enforce server-side access control or protect secrets. No fake password prompt or hardcoded credentials are included.

---

## Running Locally & Deploying to GitHub Pages

```bash
npm ci
npm run dev
```

To type-check and build:

```bash
npm run lint
npm run build
```

Push changes to the `main` branch and enable **Settings → Pages → Source: GitHub Actions** in your repository. `.github/workflows/deploy.yml` automatically builds and publishes `dist/`.
