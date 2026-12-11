// Every file in src/slides is one slide. File names decide the order.
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

export interface SlideMeta {
  title: string;
  chapter: string;
  slug: string; // '' for the first slide
  step?: string; // small extra label, e.g. "Step 1 of 4"
}

interface SlideModule {
  frontmatter: SlideMeta;
  default: AstroComponentFactory;
}

const modules = import.meta.glob<SlideModule>('../slides/*.mdx', { eager: true });

export const slides = Object.keys(modules)
  .sort()
  .map((file) => ({ ...modules[file].frontmatter, Content: modules[file].default }));

export const chapters = [...new Set(slides.map((s) => s.chapter))];

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const href = (slug: string) => (slug ? `${base}${slug}/` : base);
