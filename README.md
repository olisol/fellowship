# SHARE Digital Security Fellowship website

Static site for **fellowship.sharefoundation.info**. Plain HTML, CSS and JavaScript. No build step.

## Files

| File | What it is |
|---|---|
| `index.html` | The page |
| `css/style.css` | Colors, fonts, layout, animations |
| `js/data.js` | **All content: years and fellows. Edit this one.** |
| `js/app.js` | Page logic (no need to edit) |
| `images/fellows/` | Put fellow photos here |
| `images/logos/` | Put donor and SHARE logos here |

## Add a new year (e.g. 2027)

1. Open `js/data.js`.
2. At the bottom there is an example block for 2027. Remove the `/*` and `*/` around it.
3. Fill in the fellows. A "2027" button appears by itself, and the newest year opens first.

## Change a fellow

Edit their entry in `js/data.js`. For a photo, save it as `images/fellows/2026/name.jpg` and set `photo: "images/fellows/2026/name.jpg"`. With an empty `photo` the profile shows text only. Cards show name and project only, as in the sketch.

## Logos

In `index.html`, find the `logo-slot` boxes in the footer and replace each with an `<img>` tag (example in the comments next to them).

## Links

- Year list: `/#2026`
- One fellow: `/#2026-fellow-id`

## Test locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and go to http://localhost:8000.

## Publish

Upload the whole folder to the web host for `fellowship.sharefoundation.info`. It also works on GitHub Pages, Netlify or Cloudflare Pages with no settings.
