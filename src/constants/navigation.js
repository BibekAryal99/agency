export const mainNavigation = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'Services',
    path: '/services',
    megaMenu: [
      {
        title: 'Design',
        items: [
          { label: 'UI/UX Design', path: '/services/ui-ux-design' },
          { label: 'Brand Identity', path: '/services/brand-identity' },
          { label: 'Product Design', path: '/services/product-design' },
          { label: 'Design Systems', path: '/services/design-systems' },
        ],
      },
      {
        title: 'Development',
        items: [
          { label: 'Web Development', path: '/services/web-development' },
          { label: 'Mobile Apps', path: '/services/mobile-apps' },
          { label: 'E-Commerce', path: '/services/ecommerce' },
          { label: 'CMS Solutions', path: '/services/cms' },
        ],
      },
      {
        title: 'Marketing',
        items: [
          { label: 'SEO Optimization', path: '/services/seo' },
          { label: 'Digital Marketing', path: '/services/digital-marketing' },
          { label: 'Content Strategy', path: '/services/content-strategy' },
          { label: 'Analytics', path: '/services/analytics' },
        ],
      },
    ],
  },
  {
    label: 'Solutions',
    path: '/solutions',
  },
  {
    label: 'Portfolio',
    path: '/portfolio',
  },
  {
    label: 'Case Studies',
    path: '/case-studies',
  },
  {
    label: 'Industries',
    path: '/industries',
    megaMenu: [
      {
        title: 'Sectors',
        items: [
          { label: 'Fintech', path: '/industries/fintech' },
          { label: 'Healthcare', path: '/industries/healthcare' },
          { label: 'E-Commerce', path: '/industries/ecommerce' },
          { label: 'SaaS', path: '/industries/saas' },
        ],
      },
      {
        title: 'More',
        items: [
          { label: 'Education', path: '/industries/education' },
          { label: 'Entertainment', path: '/industries/entertainment' },
          { label: 'Real Estate', path: '/industries/real-estate' },
          { label: 'Logistics', path: '/industries/logistics' },
        ],
      },
    ],
  },
  {
    label: 'About',
    path: '/about',
    children: [
      { label: 'Our Story', path: '/about' },
      { label: 'Team', path: '/team' },
      { label: 'Careers', path: '/careers' },
      { label: 'Blog', path: '/blog' },
      { label: 'Contact', path: '/contact' },
    ],
  },
];

export const footerLinks = {
  services: [
    { label: 'UI/UX Design', path: '/services/ui-ux-design' },
    { label: 'Web Development', path: '/services/web-development' },
    { label: 'Brand Identity', path: '/services/brand-identity' },
    { label: 'SEO Optimization', path: '/services/seo' },
    { label: 'Digital Marketing', path: '/services/digital-marketing' },
    { label: 'Mobile Apps', path: '/services/mobile-apps' },
  ],
  industries: [
    { label: 'Fintech', path: '/industries/fintech' },
    { label: 'Healthcare', path: '/industries/healthcare' },
    { label: 'E-Commerce', path: '/industries/ecommerce' },
    { label: 'SaaS', path: '/industries/saas' },
    { label: 'Education', path: '/industries/education' },
    { label: 'Entertainment', path: '/industries/entertainment' },
  ],
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Team', path: '/team' },
    { label: 'Careers', path: '/careers' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ],
  resources: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
    { label: 'Sitemap', path: '/sitemap.xml' },
  ],
};
