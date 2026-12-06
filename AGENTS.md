# Burch Custom Woodworking website

A static site for Burch Custom Woodworking, a one-man woodworking shop in Fair Grove, Missouri. The shop takes on a limited number of projects, so the tone stays warm and low-pressure, never salesy. Cabinetry is the specialty, but the shop builds almost anything. **Commissions only. No finished pieces for sale and no e-commerce.**

It's hosted on GitHub Pages straight from `main`: plain HTML, CSS and JS, with no build step. Pushing to `main` puts the change live in a minute or two. Updates are usually small, so make the change, check it and push.

## Files
- `index.html`: every section (hero, Work, About, Commissions, Contact).
- `gallery.js`: the project list. **This is where most updates happen.**
- `site.js`: contact details (`CONTACT`), the email template, gallery and lightbox code.
- `styles.css`: colors and layout. The colors come from the logo: cream, dark chocolate brown `#4a2a1c` and tan `#a5835a`.
- `images/gallery/`: project photos. `images/favicon.svg` is the tab icon.

## Common updates
- **Add a project:** save the photos to `images/gallery/` with short lowercase-hyphen names (`walnut-vanity-2026.jpg`). Resize them to about 1800px on the long side, keep each under about 500 KB, and strip location data. Blur anything personal, such as family photos, mail or names. Then add an entry at the top of `GALLERY` in `gallery.js`, with every photo of the project in `photos`. Categories are listed in `CATEGORIES`. The before/after above the gallery is `FEATURED`.
- **Replace a placeholder:** fill in its `file` and remove the "Placeholder" note.
- **Hero and About photos:** in `index.html`, replace the `.ph` placeholder div (`hero-media`, `about-media`) with an `<img>` that keeps the same class.
- **Real logo:** it replaces the stand-in text lockup (`.logo` in the hero and `.mini-mark` in the header), which is made of text plus a hand-plane SVG `<symbol id="plane">`. An SVG or a transparent PNG is best.

## Rules
- Never publish a street address. Use the service area ("Fair Grove, Springfield & the surrounding area").
- Contact is by email `mailto:` and phone only. **No third-party form services**.
- The repo is public, so commit nothing private.
- When you change `styles.css`, `gallery.js` or `site.js`, raise the `?v=` number on its link in `index.html`. Otherwise phones may keep the old file for a while and the page breaks.
- Check the page on a phone-width viewport before pushing. Most visitors will be on phones.
- Design is the "Classic" look: cream background, centered logo lockup, wide photo banner under it.
- Commit messages: short and plain, describing the change. No trailers or sign-off lines.
