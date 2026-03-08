## AI Content Agency Website

A premium, cinematic multi-page website for an AI content agency. Built as a static, desktop-first site with modern CSS, editorial layouts, and tactile micro-interactions.

### Pages

- **Home (`index.html`)**: Hero, value props, and featured work preview.
- **Services (`services.html`)**: Detailed overview of key services.
- **Our Work (`work.html`)**: Cinematic video gallery of ad examples.
- **About Us (`about.html`)**: Mission, team, and testimonials.
- **Contact (`contact.html`)**: Airtable-ready project request form.

### Tech Stack

- **HTML5** multi-page static site.
- **Modern CSS** (flexbox, grid, custom properties, animations).
- **Vanilla JS** for scroll-based motion, hover effects, and video/card interactions.

No build step is required; open the HTML files directly in a browser or serve the folder with any static file server.

### Project Structure

- `index.html` – Home
- `services.html` – Services
- `work.html` – Our Work
- `about.html` – About Us
- `contact.html` – Contact
- `assets/css/styles.css` – Global styles, layout, animations.
- `assets/js/main.js` – Interactions (scroll reveals, nav, video cards, cursor halo).
- `assets/videos/` – Place your mp4 ad assets here (`ad1.mp4`–`ad6.mp4`).

> Note: The site expects video files to be available at paths like `assets/videos/ad1.mp4`. When hosted statically, ensure an `assets/videos` directory exists containing these files.

### Contact Form & Airtable Integration

The contact page includes a form whose fields are designed to mirror Airtable columns:

- **Name** (`name`)
- **Email** (`email`)
- **Phone Number** (`phone`)
- **Company Name** (`company`)
- **Business Type** (`businessType`)
- **Service Needed** (`servicesNeeded[]` – multiple checkboxes)
- **Number of Videos Needed** (`videoCount`)
- **Project Description** (`projectDescription`)
- **Lead Status** – _internal only; not shown on form_
- **Date Submitted** – _auto-generated in JavaScript when submitting_

In `assets/js/main.js`, the submit handler collects the payload and is ready for integration with an API endpoint or Airtable proxy.

#### Example Integration Sketch

Inside the submit handler you can:

```js
// Replace with your actual endpoint (e.g. Netlify Function, Cloudflare Worker, or custom backend)
await fetch('https://your-endpoint.example.com/airtable-proxy', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formPayload),
});
```

On the server side, map `formPayload` fields to your Airtable base and set:

- `Lead Status` (e.g. `"New"`)
- `Date Submitted` (e.g. the server timestamp)

### Typography & Design Notes

- Uses system fallbacks plus recommended pairings approximating:
  - **Headings**: High-contrast display serif (e.g. `Playfair Display`, `serif` fallback).
  - **Body**: Clean sans-serif (e.g. `Inter`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`).
- Color palette defined via CSS custom properties in `styles.css`:
  - Base: Off-white, black.
  - Neutrals: Light and warm grays.
  - Accents: Beige, muted gold.
- Layout uses a 12-column desktop grid with generous spacing and fluid scaling on smaller screens.

To swap in your own web fonts (e.g. Canela, GT Super Display, GT America), add the appropriate `@font-face` or `<link>` tags and update the CSS variables for font families.

### Running the Site Locally

You can:

- Open `index.html` directly in your browser, or
- Serve the folder with a lightweight static server (for correct relative paths like `assets/videos/...`), for example:

```bash
cd ai-content-agency
python -m http.server 4173
```

Then visit `http://localhost:4173` in your browser.

### Customization Checklist

- Replace video assets in `assets/videos/*.mp4` with your own creative.
- Update copy for services, mission, team, and testimonials.
- Swap logos and social links in the footer.
- Connect the contact form submit handler to your Airtable-compatible backend.

