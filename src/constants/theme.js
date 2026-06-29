export const theme = {
  colors: {
    primary: '#4F46E5',
    primaryLight: '#6366F1',
    primaryDark: '#3730A3',
    secondary: '#7C3AED',
    accent: '#06B6D4',
    dark: '#050816',
    surface: '#0F172A',
    surfaceLight: '#1E293B',
    white: '#FFFFFF',
    border: 'rgba(255, 255, 255, 0.05)',
  },
  fonts: {
    heading: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
    button: "'Manrope', sans-serif",
  },
  fontSize: {
    h1: ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.1', fontWeight: '700' }],
    h2: ['clamp(2rem, 4vw, 3.75rem)', { lineHeight: '1.1', fontWeight: '700' }],
    h3: ['clamp(1.5rem, 3vw, 3rem)', { lineHeight: '1.2', fontWeight: '700' }],
    h4: ['clamp(1.25rem, 2.5vw, 2.25rem)', { lineHeight: '1.2', fontWeight: '600' }],
    h5: ['1.75rem', { lineHeight: '1.3', fontWeight: '600' }],
    h6: ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],
  },
};

export const siteConfig = {
  name: 'Nexus',
  tagline: 'Enterprise Digital Agency',
  description: 'We craft award-winning digital experiences that drive business growth.',
  url: 'https://nexus.agency',
  ogImage: '/og-image.jpg',
  links: {
    twitter: 'https://twitter.com/nexus',
    linkedin: 'https://linkedin.com/company/nexus',
    github: 'https://github.com/nexus',
    dribbble: 'https://dribbble.com/nexus',
  },
};
