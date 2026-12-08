# SeeMOTION Africa website

Three static pages: `index.html` (Home), `services.html` (Services) and `portfolio.html` (Our Work). No build step and no dependencies apart from Google Fonts.

## 1. Add your assets (required)
Place these files in `assets/` using exactly these names:

`logo.png`, `poster.png`, `p1.jpg` to `p8.jpg`

The site will show broken images until they are added. Keep photos under about 400 KB each (around 1600 px on the long edge) for fast loading.

## 2. Run locally
Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000.

## 3. Deploy
Upload the whole folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, or ordinary web hosting). The root file must be `index.html`.

## Things to know
- **Quote form:** no backend is configured. On submit it validates the fields, then opens the visitor's email app with the enquiry pre-filled for seemotionafricafilm@gmail.com. To receive submissions directly, connect a form service (Formspree, Netlify Forms) and replace the `mailto:` code in `js/main.js`.
- **Videos:** the five YouTube IDs are listed in `portfolio.html` and the Home page (`data-id` attributes). Videos are labelled "SeeMOTION Production 01" to 05 because titles were not supplied. Edit the labels once you have the real titles.
- **Brand colours:** the palette is defined as variables at the top of `css/style.css`. The accent hex values were taken from the brief, not sampled from the logo, so compare them with `logo.png` and adjust `--red`, `--gold` and `--yellow` if needed.
- **Copy:** service descriptions are deliberately general. Replace them with approved wording about what SeeMOTION Africa actually offers (equipment lists, training topics, Online Movie details).
