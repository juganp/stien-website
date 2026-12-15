export const COMPANY = {
  name: 'Stien Glassware and Equipments',
  phone: '+91 98948 29932',
  phoneLink: 'tel:+919894829932',
  salesEmail: 'stienglassware@ymail.com',
  supportEmail: 'support@stienglassware.com',
  addressLines: ['15/6, Kumaara Veethi, Veeramanickapuram', 'Tirunelveli, Tamil Nadu 627005'],
  founded: 2000,
} as const;

export interface NavLink {
  label: string;
  path: string;
  fragment?: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Custom fabrication', path: '/custom-glassware' },
  { label: 'About', path: '/', fragment: 'about' },
  { label: 'Quality', path: '/', fragment: 'quality' },
  { label: 'Industries', path: '/', fragment: 'industries' },
  { label: 'Catalogue', path: '/catalogue' },
  { label: 'Contact', path: '/', fragment: 'contact' },
];
