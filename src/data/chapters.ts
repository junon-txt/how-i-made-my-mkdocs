// The ordered list of "chapters" the reader can mark as done.
// `id` must match the page's path inside src/content/docs (without extension).
export interface Chapter {
  id: string;
  title: string;
  section: string;
  minutes: number;
  optional?: boolean;
}

export const chapters: Chapter[] = [
  { id: 'github/what-is-it', title: 'What is GitHub?', section: 'GitHub', minutes: 3 },
  { id: 'github/how-we-use-it', title: 'How we will use it', section: 'GitHub', minutes: 3 },
  { id: 'github/register', title: 'Create your account', section: 'GitHub', minutes: 5 },
  { id: 'github/setup', title: 'Set up your project', section: 'GitHub', minutes: 10 },
  { id: 'markdown/what-is-it', title: 'What is Markdown?', section: 'Markdown', minutes: 4 },
  { id: 'markdown/playground', title: 'Try it yourself', section: 'Markdown', minutes: 5 },
  { id: 'mkdocs/what-is-it', title: 'What is MkDocs?', section: 'MkDocs', minutes: 3 },
  { id: 'mkdocs/settings-file', title: 'The settings file', section: 'MkDocs', minutes: 5 },
  { id: 'tools', title: 'Do I need extra tools?', section: 'Extra tools', minutes: 2 },
  { id: 'tools/python', title: 'Python', section: 'Extra tools', minutes: 5, optional: true },
  { id: 'tools/poetry', title: 'Poetry', section: 'Extra tools', minutes: 5, optional: true },
  { id: 'example', title: 'A practical example', section: 'Practice', minutes: 15 },
  { id: 'template', title: 'The template', section: 'Practice', minutes: 2 },
];
