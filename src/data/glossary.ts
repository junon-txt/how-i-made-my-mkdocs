// Plain-language definitions. Used by <Term> tooltips and the Glossary page.
export const glossary: Record<string, { term: string; short: string }> = {
  github: {
    term: 'GitHub',
    short: 'A website that stores your project files online, keeps every old version, and can publish websites for free.',
  },
  repository: {
    term: 'Repository (repo)',
    short: 'A project folder that lives on GitHub. It holds all your files and their history.',
  },
  commit: {
    term: 'Commit',
    short: 'Saving a change on GitHub, with a short note describing what you changed. Like a "save point" in a video game.',
  },
  branch: {
    term: 'Branch',
    short: 'A parallel copy of your project. We only use the main one, called "main", so you can ignore this.',
  },
  pages: {
    term: 'GitHub Pages',
    short: 'A free GitHub service that turns files in a repository into a public website.',
  },
  actions: {
    term: 'GitHub Actions',
    short: 'Robots that GitHub runs for you. Ours builds and publishes your website every time you save.',
  },
  workflow: {
    term: 'Workflow',
    short: 'A recipe file that tells GitHub Actions what to do, step by step. Ours lives in .github/workflows/.',
  },
  markdown: {
    term: 'Markdown',
    short: 'A simple way to write formatted text using normal characters, like **bold** or # Title.',
  },
  mkdocs: {
    term: 'MkDocs',
    short: 'A program that turns a folder of Markdown files into a nice-looking website.',
  },
  material: {
    term: 'Material for MkDocs',
    short: 'A popular "theme" (visual style) for MkDocs. It gives your site menus, search, dark mode and more.',
  },
  yaml: {
    term: 'YAML',
    short: 'A format for settings files that uses "name: value" lines. mkdocs.yml is written in YAML.',
  },
  python: {
    term: 'Python',
    short: 'A programming language. MkDocs is written in it, so it is needed to run MkDocs on your own computer.',
  },
  poetry: {
    term: 'Poetry',
    short: 'A helper that installs the exact tools a Python project needs, in a separate, tidy box.',
  },
  terminal: {
    term: 'Terminal',
    short: 'A window where you type commands instead of clicking. On Windows it is called PowerShell or Windows Terminal.',
  },
  build: {
    term: 'Build',
    short: 'Turning your Markdown files into real web pages (HTML). MkDocs does this.',
  },
  deploy: {
    term: 'Deploy / publish',
    short: 'Putting the built website on the internet so anyone can visit it.',
  },
  url: {
    term: 'URL',
    short: 'A web address, like https://example.com.',
  },
  username: {
    term: 'Username',
    short: 'Your public name on GitHub. It becomes part of your website address.',
  },
};
