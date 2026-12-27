# Chunyang's Site

Chunyang Tang's personal website: research publications, project showcases, writing, and personal interests. It supports dark mode, responsive layouts, and optimized images.

## Stack

- Astro 5
- Tailwind CSS 4 via `@tailwindcss/vite`
- Astro Content Collections (`src/content/`)
- Markdown + KaTeX (remark/rehype plugins)

## Quick Start

```bash
npm install
npm run dev
```

App runs locally at `http://localhost:4321`.

## Commands

- `npm run dev`: start dev server
- `npm run build`: production build to `dist/`
- `npm run preview`: preview production build
- `npm run astro`: run Astro CLI
- `npm test` builds the site and checks detail routes, existing blog URLs, media, local links, seasonal dates and artwork.

## Project Layout

```text
src/
  components/   UI sections, publication/project items, authors, and resource links
  layouts/      Shared page shell and detail-page layout
  pages/        Route files
  content/      Blog, publication, and project folders with Markdown and local images
  content.config.ts  Collection loaders and schemas
  lib/content.ts     Queries, sorting, URL generation, and detail-page validation
  lib/seasonal/      Calendar, homepage behavior, and vector ornaments
  assets/seasonal/   Selected light and dark WebP illustrations
  styles/       Global Tailwind/CSS customizations
data/
  cv.ts         Education data
  occasions.mjs Seasonal greetings and theme choices
  site.ts       Shared profile/contact links
  venues.ts     Journal/conference names, types, and accent colors
design/         Editable publication artwork and its source notes
```

## Content Notes

- Blog posts are under `src/content/blog/<slug>/index.md`.
- Post images can live next to the markdown file (for example `src/content/blog/<slug>/image.jpg`) and be referenced as `./image.jpg` in the markdown.
- Site-wide profile/contact values are centralized in `data/site.ts`.
- Education data live in `data/cv.ts`.

## Seasonal homepage

The homepage uses Beijing time (`Asia/Shanghai`). The [calendar](src/lib/seasonal/calendar.mjs) chooses a greeting when the page opens and checks again at midnight and when a visitor returns to the tab. No annual rebuild is needed. Outside a celebration or with JavaScript disabled, the original grid stays in place.

| Occasion | Days shown, inclusive |
| --- | --- |
| New Year | Dec 31 – Jan 2 |
| Spring Festival | Lunar New Year’s Eve through day 7 |
| Lantern Festival | Days 14–15 of the first lunar month |
| Pi Day | Mar 14 |
| Tsinghua Anniversary | Last Sunday in April and the preceding Saturday |
| International Day of Light | May 15–17 |
| Global Accessibility Awareness Day | Third Thursday in May |
| Dragon Boat Festival | One day before through one day after lunar 5/5 |
| Pride Month | Jun 26–30 |
| International Moon Day | Jul 20 |
| World Photography Day | Aug 19 |
| Mid-Autumn Festival | Two days before through one day after lunar 8/15 |
| World Sight Day | Second Thursday in October and one day either side |
| Halloween | Oct 30–31 |
| World Science Day | Nov 10 |
| Christmas | Dec 20–27 |

The calendar uses the first matching window. Accessibility takes precedence over Light, Dragon Boat over Pride, and Mid-Autumn over Sight. The [lunar table](src/lib/seasonal/lunar.mjs) covers 2026–2100 using the [Hong Kong Observatory conversion tables](https://www.hko.gov.hk/en/gts/time/conversion1_text.htm). Outside those years, only solar dates are shown.

### Maintaining an occasion

- Edit [occasions.mjs](data/occasions.mjs) for the greeting and each theme’s collection. Keep the message in the text so it works without the decorative artwork.
- Store each selected 960 × 640 WebP in `src/assets/seasonal/<collection>/<id>.webp`. [SeasonalGreeting.astro](src/components/SeasonalGreeting.astro) resolves fingerprinted URLs at build time. The [browser component](src/lib/seasonal/client.ts) requests only the current illustration and swaps it when the theme changes.
- For a new occasion, use the same ID in the calendar, [emblems](src/lib/seasonal/emblems.mjs) and [ornaments](src/lib/seasonal/ornaments.mjs). The ornaments load only on celebration days. Keep layout and collection colors in [seasonal.css](src/styles/seasonal.css).
- Run `npm test` after editing. To check a date in a browser test, set the clock before loading the homepage, for example `await page.clock.setFixedTime(new Date('2027-04-25T12:00:00+08:00'))`. Toggle the theme to check both images.

To inspect an entire year, run the following from the project root. Each `start` is inclusive, each `end` is exclusive and `anchor` is the date printed on the greeting.

```bash
node --input-type=module -e "import { windowsFor } from './src/lib/seasonal/calendar.mjs'; console.table(windowsFor(2027))"
```

## Publications and Projects

Each item is a folder containing `index.md` and its images. Frontmatter supplies the listing and detail-page header; Markdown supplies the longer introduction.

- Publications: `src/content/publications/<id>/index.md` -> `/publications/<id>`; listed on the profile page.
- Projects: `src/content/projects/<id>/index.md` -> `/projects/<id>`; listed on the projects page.
- Keep folder names stable after publishing: they determine each page's URL independently of its title.
- Set `detailPage: true` to give an item its own page. Publication pages need a Markdown introduction; project pages can start with their summary, screenshot, and resources.
- Publications appear newest first by `pubDate`; projects follow their numeric `order`.
- Store images beside the entry and use relative paths such as `image: ./overview.png`. Provide descriptive alt text. Publications can have a separate 4:3 `thumbnail` for the listing and a larger `image` with a caption for the detail page.
- For project diagrams, set `thumbnailFit: contain` to show the whole cover and `imagePadding: true` to leave room around it.
- Use `contribution` for a concise account of your role. Add reports to `media`, setting `featured: true` for selected coverage near the introduction and `institutional: true` for an institution's own reporting.
- Register journal and conference names in `data/venues.ts` and reference the venue ID in each publication.

The [content schema](src/content.config.ts) describes all supported fields. Shared components keep author lists, venue labels, project status, and external-link indicators consistent across the site.

See [publication artwork](design/README.md) for the editable thumbnail sources.
