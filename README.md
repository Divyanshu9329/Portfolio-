# Divyanshu Pandey’s portfolio

The Editorial Engineer direction uses paper tones, serif headlines, a monochrome portrait, and product illustrations. The home page puts selected work first for recruiters. Dedicated case studies cover each project’s architecture and contributions.

## Run locally

Run `node build.mjs` in this folder, then `python -m http.server 8765 --directory dist`. Open `http://localhost:8765`.

## Update content

- `content.mjs` holds profile links, project details, and skills.
- `build.mjs` holds the shared page layout, homepage copy, and case study template. It generates the four HTML pages, sitemap, and robots file.
- `dist/assets/` holds the stylesheet, motion script, portrait, résumé, and social images.

## Deploy

Run `node build.mjs` and publish the `dist` directory on a static host. Set `PORTFOLIO_ORIGIN` before building when the production domain changes so canonical URLs, social metadata, and the sitemap match. The Sites configuration lives in `.openai/hosting.json`.

## Content review

Project visuals are labeled concepts. Confirm any future live demo or public project link before adding it. The résumé download is a public-facing edition with the phone number removed. The homepage uses résumé-backed education, internship dates, and achievements.
