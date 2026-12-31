import { dateSeal, seasonAt } from './calendar.mjs';

type Illustration = { collection: string; src: string; alt: string };
type Card = {
  name: string;
  text: string;
  zh?: string;
  lang?: string;
  monthOnly?: boolean;
  images: { light: Illustration; dark: Illustration };
};

// Include the space before a bilingual label. CSS fits the chosen scale
// to the available width and still permits wrapping at larger text sizes.
function titleLength({ name, zh }: Card) {
  const length = name.length + (zh ? zh.length + 1 : 0);
  if (length >= 32) return 'extra-long';
  if (length >= 29) return 'long';
  if (length >= 24) return 'medium';
  return 'short';
}

// One element owns the homepage listeners. Astro replaces it on navigation.
export class SeasonalGreeting extends HTMLElement {
  private timer?: number;
  private observer = new MutationObserver(() => this.refresh());
  private cards?: Record<string, Card>;
  private decorationKeys: string[] = [];

  connectedCallback() {
    this.observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('pageshow', this.refresh);
    document.addEventListener('visibilitychange', this.refresh);
    this.refresh();
  }

  disconnectedCallback() {
    window.clearTimeout(this.timer);
    this.observer.disconnect();
    window.removeEventListener('pageshow', this.refresh);
    document.removeEventListener('visibilitychange', this.refresh);
  }

  private reset() {
    this.hidden = true;
    delete this.dataset.titleLength;
    const body = document.body;
    delete body.dataset.celebration;
    delete body.dataset.edition;
    delete body.dataset.artTheme;
    for (const key of this.decorationKeys) body.style.removeProperty('--season-' + key);
    const image = this.querySelector('img')!;
    image.removeAttribute('src');
    image.alt = '';
  }

  private refresh = () => {
    const { id, anchor, checkInMs } = seasonAt();
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(this.refresh, checkInMs + 50);

    if (!id || !anchor) {
      if (!this.hidden) this.reset();
      return;
    }

    this.cards ??= JSON.parse(this.dataset.cards!);
    const card = this.cards?.[id];
    if (!card) return this.reset();

    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const { collection, src, alt } = card.images[theme];
    const image = this.querySelector('img')!;
    const date = this.querySelector('time')!;
    const seal = dateSeal(anchor, card.monthOnly);
    if (image.getAttribute('src') === src && date.dateTime === seal.dateTime) return;

    date.dateTime = seal.dateTime;
    date.setAttribute('aria-label', seal.label);
    date.querySelector('.season-number')!.textContent = seal.top;
    date.querySelector('.season-unit')!.textContent = seal.bottom;
    this.dataset.titleLength = titleLength(card);
    const heading = this.querySelector('h2')!;
    heading.textContent = card.name;
    heading.lang = card.lang ?? 'en';
    this.querySelector('p')!.textContent = card.text;
    const translation = this.querySelector<HTMLElement>('.season-heading > span')!;
    translation.hidden = !card.zh;
    translation.textContent = card.zh ?? '';

    const body = document.body;
    body.dataset.celebration = id;
    body.dataset.edition = collection;
    body.dataset.artTheme = theme;
    this.hidden = false;
    // Avoid displaying the previous painting against the new theme while loading.
    image.style.visibility = 'hidden';
    image.onload = () => image.style.removeProperty('visibility');
    image.onerror = () => {
      if (this.isConnected && image.hasAttribute('src')) this.reset();
    };
    image.alt = alt;
    image.src = src;
    this.decorate(id, theme);
  };

  private async decorate(id: string, theme: 'light' | 'dark') {
    // Ordinary visits skip all of the vector artwork.
    const ornaments = await import('./ornaments.mjs').catch(() => null);
    if (!ornaments || !this.isConnected) return;
    const body = document.body;
    if (body.dataset.celebration !== id || body.dataset.artTheme !== theme) return;

    const details = ornaments.pageTreatment(id, theme);
    this.decorationKeys = Object.keys(details);
    for (const [key, value] of Object.entries(details)) {
      body.style.setProperty('--season-' + key, value);
    }
  }
}
