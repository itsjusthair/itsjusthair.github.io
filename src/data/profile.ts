// Your name, links and CVs. To add a photo, save a square one as src/assets/photo.jpg.
export const profile = {
  name: 'Ta Tuan Hai',
  // The two lines under your name on each page.
  headline: {
    research: ['B.Sc. Data Science and AI, HUST', 'AI Engineer at Sun Asterisk, Hanoi'],
    engineering: ['AI Engineer', 'Sun Asterisk, Hanoi'],
  },
  links: [
    { label: 'Email', href: 'mailto:tuanhai1304@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/itsjusthair' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ta-hai/' },
  ],
  cv: {
    research: '/files/ta-tuan-hai-cv-research.pdf',
    engineering: '/files/ta-tuan-hai-cv-engineering.pdf',
  },
};
export type PageName = keyof typeof profile.cv;
