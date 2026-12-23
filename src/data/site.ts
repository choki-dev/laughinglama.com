import { withBase } from '../utils/base';

// Central site settings.
// LOGO: when the logo file arrives, put it in /public/images/ and set LOGO_SRC,
// e.g. withBase('/images/logo.png'). While it is null a placeholder emblem is shown.
export const LOGO_SRC: string | null = withBase('/images/logo.png?v=2');

export const site = {
  name: 'Laughing Lama',
  tagline: 'Hotels & Consultancy Services',
  slogan: 'Managing Hotels. Building Experiences.',
  email: 'corporate@laughinglama.com',
  location: 'Bhutan',
  social: {
    facebook: '#',
    instagram: '#',
    linkedin: '#',
    youtube: '#',
  },
};

// `section` is the id of the matching section on the home page (used to
// highlight the menu while scrolling there); `page` is a separate page.
export const nav = [
  { label: 'Home', href: withBase('/'), section: 'home' },
  { label: 'About Us', href: withBase('/about'), page: '/about' },
  { label: 'Our Services', href: withBase('/#services'), section: 'services' },
  { label: 'Our Hotels', href: withBase('/#hotels'), section: 'hotels' },
  { label: 'Why LLH', href: withBase('/why-llh'), page: '/why-llh' },
  { label: 'Founder', href: withBase('/#founder'), section: 'founder' },
  { label: 'Contact', href: withBase('/#contact'), section: 'contact' },
];
