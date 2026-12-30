export const PAGES = {
  home: { path: '/', title: 'Kellie Petersen | Software Engineer' },
  contact: {
    path: '/contact',
    title: 'Contact | Kellie Petersen',
    description:
      'Get in touch with Kellie Petersen, a software engineer building websites and applications in React, TypeScript and Clojure.',
  },
}

export function pageFromPath(path) {
  return path.replace(/(\.html)?\/*$/, '') === PAGES.contact.path
    ? 'contact'
    : 'home'
}
