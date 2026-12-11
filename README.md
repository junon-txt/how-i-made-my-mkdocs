# How I made my MkDocs

A friendly, interactive, step-by-step tutorial for **non-technical people** on publishing a free
website with GitHub, Markdown and [MkDocs](https://www.mkdocs.org/) (Material theme), hosted on
GitHub Pages.

👉 **Read it here: <https://junon-txt.github.io/how-i-made-my-mkdocs/>**

## What's in this repository

| Path | What it is |
| --- | --- |
| `src/content/docs/` | The tutorial pages (MDX). |
| `src/components/` | Interactive widgets: progress tracker, quizzes, Markdown playground, config builder... |
| `src/data/` | Chapter list and glossary. |
| `template/` | The minimal MkDocs website readers download (released as `mkdocs-template.zip`). |
| `.github/workflows/deploy.yml` | Builds the tutorial and deploys it to GitHub Pages; also checks the template builds. |
| `.github/workflows/release-template.yml` | Publishes `template/` as a release asset when a `template-v*` tag is pushed. |

The tutorial itself is built with [Astro Starlight](https://starlight.astro.build/), chosen for its
reader-friendly navigation, search and components. The *subject* of the tutorial is MkDocs.

## Develop

```powershell
npm install
npm run dev        # http://localhost:4321/how-i-made-my-mkdocs/
npm run build      # static site in dist/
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
