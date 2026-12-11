# How I made my MkDocs

A friendly, interactive, step-by-step tutorial for **non-technical people** on publishing a free
website with GitHub, Markdown and [MkDocs](https://www.mkdocs.org/) (Material theme), hosted on
GitHub Pages.

👉 **Read it here: <https://robin.ar/how-i-made-my-mkdocs/>**

## What's in this repository

| Path | What it is |
| --- | --- |
| `src/slides/` | One `.mdx` file per slide. The file name sets the order; frontmatter sets title, chapter and URL. |
| `src/components/` | The animations and the Markdown playground. |
| `src/layouts/Deck.astro` | The slide frame: progress bar, contents menu, keyboard/swipe navigation. |
| `template/` | The minimal MkDocs website readers download (released as `mkdocs-template.zip`). |
| `.github/workflows/deploy.yml` | Builds the slides and deploys them to GitHub Pages; also checks the template builds. |
| `.github/workflows/release-template.yml` | Publishes `template/` as a release asset when a `template-v*` tag is pushed. |

The tutorial is a small [Astro](https://astro.build/) slide deck. Its *subject* is MkDocs.

## Develop

```powershell
npm install
npm run dev        # http://localhost:4321/how-i-made-my-mkdocs/
npm run build      # static site in dist/ (use ← → to move between slides)
```

Preview the template:

```powershell
cd template
python -m pip install -r requirements.txt
python -m mkdocs serve
```

## Release a new template version

```powershell
git tag template-v1.0.1
git push origin template-v1.0.1
```
