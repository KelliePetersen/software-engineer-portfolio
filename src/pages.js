export const PAGES = {
  home: { path: '/', title: 'Kellie Petersen | Software Engineer' },
  contact: {
    path: '/contact',
    title: 'Contact | Kellie Petersen',
    description:
      'Get in touch with Kellie Petersen, a software engineer building websites and applications in React, TypeScript and Clojure.',
  },
  // Netlify serves 404.html, with a 404 status, for any URL without a file of its own
  notFound: {
    path: '/404',
    title: 'Page not found | Kellie Petersen',
    noindex: true,
  },
}

export function pageFromPath(path) {
  const clean = path.replace(/(\/index)?(\.html)?\/*$/, '') || '/'
  return (
    Object.keys(PAGES).find((page) => PAGES[page].path === clean) ?? 'notFound'
  )
}
