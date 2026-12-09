export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  author: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  socialLinks: string[];
  /** Booking URL for every "Let's talk" CTA — links directly to Cal.com */
  bookingUrl: string;
  twitter?: {
    site: string;
    creator: string;
  };
  verification?: {
    google?: string;
    bing?: string;
  };
  /**
   * Branding configuration
   * Logo files: Replace SVGs in src/assets/branding/
   * Favicon: Replace in public/favicon.svg
   */
  branding: {
    /** Logo alt text for accessibility */
    logo: {
      alt: string;
    };
    /** Favicon path (lives in public/) */
    favicon: {
      svg: string;
    };
    /** Theme colors for manifest and browser UI */
    colors: {
      /** Browser toolbar color (hex) */
      themeColor: string;
      /** PWA splash screen background (hex) */
      backgroundColor: string;
    };
  };
}

const siteConfig: SiteConfig = {
  name: 'We Shall Build',
  description:
    'For founders and technical leads facing the decisions that cost time and money: build or buy, who to hire, and whether what AI built will hold.',
  url: import.meta.env?.SITE_URL || 'http://localhost:4321',
  ogImage: '/og-default.png',
  author: 'Vishal Shanbhag',
  email: 'contact@weshall.build',
  socialLinks: [
    'https://github.com/vshanbha',
    'https://stackoverflow.com/users/2324541/vvs',
    'https://www.linkedin.com/in/vishal-shanbhag-70b679a/',
  ],
  bookingUrl: 'https://cal.com/vshanbhag/conversation-with-vishal',
  // Twitter metadata - update with your actual handles or remove
  // twitter: {
  //   site: '@yourhandle',
  //   creator: '@yourhandle',
  // },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    bing: process.env.BING_SITE_VERIFICATION,
  },
  branding: {
    logo: {
      alt: 'We Shall Build',
    },
    favicon: {
      svg: '/favicon.svg',
    },
    colors: {
      themeColor: '#C2684A',
      backgroundColor: '#FAF8F5',
    },
  },
};

export default siteConfig;
