# G-FORCE – Shirsath Engineering Services Pvt. Ltd. website

HTML5, Tailwind CSS v4 (browser CDN), vanilla JavaScript, custom CSS. No build step and no scripts to run.

## Run locally
1. Unzip and open the `g-force-website` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` > **Open with Live Server**.

Double-clicking the file will not load the header and footer (browsers block it).
An internet connection is needed for Tailwind, icons, fonts and the map.

## Structure
- `index.html` – Home
- `pages/` – about, services, construction, gfrp-frp, precast, solar, consultancy, projects, contact, privacy, terms
- `components/header/`, `components/footer/` – shared HTML, CSS, JS
- `js/` – `components.js` (loader), `main.js`, `animations.js`, `contact-form.js`
- `css/` – `style.css`, `animations.css`, `responsive.css`
- `assets/images/` – images by section

## Replacing images (no code needed)
Save your photo over the existing file with the **same name** (JPG). Images are cropped to fit automatically.

The current images are **cropped and enlarged from your homepage mockup**. They look soft on large screens.
Stock sites could not be downloaded from the build environment.

| File in `assets/images/` | Used for | Suggested width |
|---|---|---|
| `hero/hero-main.jpg` | Home hero, Services, Construction | 2000px |
| `construction/card.jpg` | Service card, About | 1200px |
| `gfrp/card.jpg` | GFRP card and page | 1600px |
| `precast/card.jpg` | Precast card, custom product | 1200px |
| `solar/card.jpg` | Solar card and overview | 1200px |
| `consultancy/card.jpg` | Consultancy and engineering sections | 1600px |
| `projects/construction.jpg`, `industrial.jpg`, `precast.jpg`, `solar.jpg` | Project categories, page banners, Why Choose Us (industrial) | 1600px |
| `general/industrial-plant.jpg` | About sections and banner | 1600px |
| `general/cta-skyline.jpg` | Call-to-action strip, Contact banner | 1600px |

Compress large photos (for example with squoosh.app) to under about 300 KB.

### Possible free photos to download by hand
These links came from web search results. The pictures were **not viewed or checked**; look at each one and confirm its licence on the page (avoid anything marked Unsplash+, which is paid).
- Construction: https://www.pexels.com/photo/2445320 or https://unsplash.com/photos/a-construction-site-with-a-crane-and-a-building-in-the-background-UssjZ_2hI3Q
- Solar: https://unsplash.com/photos/two-men-working-on-the-roof-of-a-house-RGkNFjRPyO0
- Precast / blocks: https://unsplash.com/photos/a-close-up-of-a-bunch-of-cement-blocks-skI3TxvbIkM
- Engineering drawings: https://www.pexels.com/photo/3862135

Product cards marked "Product photo to be added": replace the `div.photo-slot` with
`<img src="../assets/images/precast/your-file.jpg" alt="Product name" class="w-full aspect-[16/10] object-cover">`

## Updating content
- Menu and footer: `components/header/header.html`, `components/footer/footer.html` (use `data-href` / `data-src` with paths from the site root).
- Projects: copy an `<article data-category="...">` block in `pages/projects.html`.
- Client logos: add files to `assets/images/clients/` and replace the items in `index.html` (`#clients`).
- Contact details: search the project for `9001947003` and `shirsathengineering2021`.
- Form backend: set `FORM_ENDPOINT` in `js/contact-form.js`.

## Confirm before going live
1. Email: the card and mockup read `shirsathengineering2021@gmail.com`; the written brief read `shirshathengineering2021@gmail.com`. The site uses the card spelling.
2. That +91 9001947003 receives WhatsApp.
3. Real photos, and a high-resolution or vector logo (the current mark is cut from the card).
4. Client logos, testimonials, projects, story, vision/mission, certifications, address, director profile.
5. Product descriptions and solar brand wording.
6. Privacy Policy and Terms (drafts, need legal review).
7. Social media links (none supplied).
8. For production, consider compiling Tailwind to a static CSS file.

A Careers page was left out because no openings were supplied.
