# Seoul Bites & Sights

A multilingual Seoul travel guide prototype for international visitors.

## Local development

```bash
npm install
npm run dev
```

## Routes

- `/en` home — pick an area
- `/en/areas/[area]` combined food + attraction feed for one area, with a type filter (`?type=food` / `?type=attraction`)
- `/en/spots/[slug]` spot detail (food or attraction)

Same routes exist under `/ja` and `/zh`. This is a simplified v1 scoped down from the original PRD sitemap (no newsletter, affiliate links, `/guides`, or `/about` yet).
