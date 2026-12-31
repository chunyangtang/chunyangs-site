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

The homepage follows Beijing time (`Asia/Shanghai`). The [calendar](src/lib/seasonal/calendar.mjs) chooses a greeting when the page opens and checks again at midnight and when a visitor returns to the tab. Outside a celebration or with JavaScript disabled, the original grid stays in place. In 2027 the 37 occasions cover 91 days, leaving 274 ordinary days.

These are editorial display windows. A greeting can start before the date on its seal or continue afterward.

| Occasion | Days shown, inclusive |
| --- | --- |
| New Year | Dec 31 – Jan 2 |
| Laba Festival | Lunar 12/7–8 |
| [African and Afrodescendant Culture](https://www.unesco.org/en/days/african-culture) · [Ghanaian kente](https://ich.unesco.org/en/RL/craftsmanship-of-traditional-woven-textile-kente-02130) | Jan 24 |
| Spring Festival | Lunar New Year’s Eve through day 8 |
| Lantern Festival | Lunar 1/14–15 |
| Jingzhe | Solar term and the preceding day |
| International Women’s Day | Mar 8 |
| Eid al-Fitr | Singapore’s date for Hari Raya Puasa and the following day |
| Pi Day | Mar 14 |
| [Nowruz](https://www.unesco.org/en/days/nowruz) | Mar 20–21, with the international observance on the seal |
| Qingming | Solar term and the preceding day |
| World Book Day | Apr 22–23 |
| Tsinghua Anniversary | Last Sunday in April and the preceding Saturday |
| May Day | May 1–3 |
| International Day of Light | May 15–17 |
| Global Accessibility Awareness Day | Third Thursday in May |
| Global Running Day | First Wednesday in June |
| Dragon Boat Festival | One day before through one day after lunar 5/5 |
| [Fête de la Musique](https://fetedelamusique.culture.gouv.fr/actualites/presentation-de-la-fete-de-la-musique2) | Jun 20–21 |
| [São João](https://www.gov.br/turismo/pt-br/assuntos/ultimas-noticia/dia-de-sao-joao-e-celebrado-em-todo-o-brasil/) | Jun 24, or its eve if Dragon Boat falls on Jun 24 |
| Pride Month | Jun 26–30 |
| [Tanabata](https://web-japan.org/kidsweb/manga/0707/) | Jul 6–7, following the July tradition |
| International Moon Day | Jul 19–20 |
| International Day of Friendship | Jul 29–30 |
| Qixi Festival | Lunar 7/5–7 |
| World Photography Day | Aug 18–20 |
| White Dew | Solar term and the preceding day |
| Mid-Autumn Festival | Two days before through one day after lunar 8/15 |
| [International Day of Sign Languages](https://www.un.org/en/observances/sign-languages-day) | Sep 23 |
| Double Ninth Festival | Lunar 9/8–9 |
| World Sight Day | Second Thursday in October and one day either side |
| Halloween | Oct 30–31 |
| [Día de Muertos](https://ich.unesco.org/en/lists?RL=00054) | Nov 1–2 |
| World Science Day | Nov 10 |
| Light Snow | Solar term and the following day |
| International Mountain Day | Dec 10–11 |
| Christmas | Dec 20–27 |

**Dates and overlap**

- **36 of the 37 greetings are scheduled through 2100.** There are 21 fixed annual dates and 4 weekday rules. These 25 continue beyond 2100.
- The other 11 automatic greetings use seven lunar festivals and four solar terms from the [Hong Kong Observatory tables](https://www.hko.gov.hk/en/gts/time/conversion1_text.htm). The [local table](src/lib/seasonal/lunar.mjs) spans 2026–2100. Skip repeated lunar months. A civil year can have zero, one or two Laba dates.
- The [Observatory flags a possible one-day shift](https://www.hko.gov.hk/en/gts/time/conversion.htm) for new moons near midnight. Recheck Double Ninth in 2057, Mid-Autumn in 2089 and Qixi in 2097 against future editions.
- **Eid al-Fitr appears only on March 10–11, 2027.** The seal shows March 10, [Singapore’s published date](https://www.mom.gov.sg/newsroom/press-releases/2026/0618-public-holidays-for-2027). This is a one-time greeting.

### Resolving date overlaps

The homepage shows one greeting for the whole Beijing day. From 2027 through 2100, 190 days have overlapping windows. On 40 of those days, two occasions share the same date. No scheduled greeting is completely hidden.

1. A specific occasion takes precedence over the Pride Month window. A greeting on its actual date takes precedence over another greeting’s early or extended days.
2. If two actual dates coincide, protect the greeting with only one display day. The other greeting keeps its own seal and appears on adjacent days in its original window. In 2030, for example, Accessibility gets May 16 and Light gets May 15 and 17.
3. When both greetings have several days, the pairs in [calendar.mjs](src/lib/seasonal/calendar.mjs) specify which one keeps the date. The pair list avoids relying on source order. São João can use its traditional eve when Dragon Boat falls on June 24.
4. On shared days outside the actual dates, favor the window ending first, then the earlier occasion. If both dates and ends match, the other greeting gets the eve. For example, Jingzhe appears on March 4 and Lantern Festival on March 5 in 2034.

### Maintaining an occasion

- Edit [occasions.mjs](data/occasions.mjs) for the greeting and each theme’s collection. Give visitors one concrete detail about the occasion or a warm wish. Avoid first-person anecdotes and statements of personal taste. Set `lang` for a non-English title and `zh` for a separate Chinese label.
- The title size follows the space beside the date seal. [The browser component](src/lib/seasonal/client.ts) counts the title and optional Chinese label to choose a size range. Keep the full title and allow it to wrap on narrow screens.
- Choose a detail specific to each occasion. Vary the setting, materials and point of view between scenes. Reserve patterned tableware for scenes that call for it. Describe each painting in its theme’s `alt` field, avoiding a repetition of the greeting.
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
