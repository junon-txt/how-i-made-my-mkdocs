# My Website

A personal website made with [MkDocs](https://www.mkdocs.org/) and the
[Material theme](https://squidfunk.github.io/mkdocs-material/), published for free
with GitHub Pages.

## Where things are

| File / folder                    | What it is                                         |
| -------------------------------- | -------------------------------------------------- |
| `docs/`                          | Your pages. One `.md` file = one page.             |
| `mkdocs.yml`                     | Settings: site name, menu, colors.                 |
| `.github/workflows/deploy.yml`   | The robot that publishes your site. Don't touch!   |
| `requirements.txt`               | The tools the robot installs.                      |
| `pyproject.toml`                 | Optional, for previewing on your computer (Poetry).|

## Preview on your computer (optional)

```powershell
poetry install
poetry run mkdocs serve
```

Then open <http://127.0.0.1:8000> in your browser.
