import { Marked } from 'marked';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// A Markdown renderer that never outputs raw HTML or unsafe links.
export const md = new Marked({
  gfm: true,
  renderer: {
    html({ text }) {
      return esc(text);
    },
    link({ href, text }) {
      const safe = /^(https?:|mailto:|#|[\w./-]+\.md$)/i.test(href) ? href : '#';
      return `<a href="${esc(safe)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;
    },
    image({ text }) {
      return `<span class="md-img">🖼️ ${esc(text || 'picture')}</span>`;
    },
  },
});
