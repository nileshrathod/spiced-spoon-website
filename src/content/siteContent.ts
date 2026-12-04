/**
 * ============================================================================
 * SPICED SPOON — BUSINESS INFORMATION & COPY CONFIGURATION
 * ============================================================================
 */

export interface OpeningHourRow {
  days: string;
  hours: string;
}

export interface SiteContent {
  businessName: string;
  cityRegion: string;
  logoPath: string;
  logoAlt: string;
  social: {
    instagramUrl: string;
    instagramHandle: string;
    facebookUrl: string;
    facebookLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    imagePath: string;
    imageAlt: string;
  };
  about: {
    heading: string;
    lead: string;
    paragraphs: string[];
    imagePath: string;
    imageAlt: string;
    highlights: {
      title: string;
      detail: string;
    }[];
  };
  contact: {
    streetAddress: string | null;
    mapsUrl: string | null;
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    openingHours: OpeningHourRow[];
    cityMapsFallbackUrl: string;
  };
  footer: {
    summary: string;
  };
}

export const siteContent: SiteContent = {
  businessName: 'Spiced Spoon',
  cityRegion: 'Regina, Saskatchewan, Canada',
  logoPath: 'images/branding/spiced-spoon-logo.png',
  logoAlt: 'Spiced Spoon — Deliciously Diverse official logo',

  social: {
    instagramUrl: 'https://www.instagram.com/spicedspoon/',
    instagramHandle: '@spicedspoon',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61596132060531&sk=photos',
    facebookLabel: 'Spiced Spoon on Facebook',
  },

  hero: {
    eyebrow: '2104A Grant Road · Regina, Saskatchewan',
    headline: 'Spiced Spoon',
    description:
      'Deliciously Diverse Indian snacks, warm masala chai, and chilled beverages in Regina, Saskatchewan. Join us for our Opening Day celebration on Sunday, December 6, 2026.',
    primaryCtaLabel: 'Explore Our Menu',
    secondaryCtaLabel: 'Get Directions',
    imagePath: 'images/food/hero-spiced-table.jpg',
    imageAlt:
      'Spiced Spoon dining table spread with spiced dishes, fresh herbs, flatbread, and whole aromatics',
  },

  about: {
    heading: 'The Perfect Pinch of Spice in Regina',
    lead: 'Spiced Spoon brings freshly prepared Indian street snacks, brewed chai, and chilled house drinks to 2104A Grant Road in Regina, Saskatchewan.',
    paragraphs: [
      'From crisp potato fritters tucked inside soft Vada Pav buns and spiced Kathi Rolls to crunchy Pani Puri served with tangy spiced water, every dish is crafted for fresh flavour and welcoming local hospitality.',
      'Visit us for Opening Day on Sunday, December 6, 2026 from 10:00 AM to 6:00 PM to enjoy special introductory pricing on individual favourites and Opening Combo Deals.',
    ],
    imagePath: 'images/gallery/handcrafted-spice-craft.jpg',
    imageAlt:
      'Handcrafted wooden tasting spoon alongside whole cardamom pods, cinnamon sticks, dried red chillies, and ground spices on dark slate',
    highlights: [
      {
        title: 'Regina Location',
        detail: 'Find us at 2104A Grant Road, Regina, SK — convenient neighbourhood pickup and counter service.',
      },
      {
        title: 'Opening Day Specials',
        detail: 'Introductory CAD pricing on snacks, hot tea, coffee, mango lassi, cold cocoa, and combos on Dec 6.',
      },
      {
        title: 'Direct Call & WhatsApp',
        detail: 'Reach our kitchen team directly at 306-351-2130 or follow @spicedspoon on Instagram & Facebook.',
      },
    ],
  },

  contact: {
    streetAddress: '2104A Grant Road, Regina, Saskatchewan',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=2104A+Grant+Road%2C+Regina%2C+SK',
    phone: '306-351-2130',
    whatsapp: '306-351-2130',
    email: null,
    openingHours: [
      {
        days: 'Opening Day · Sunday, Dec 6, 2026',
        hours: '10:00 AM – 6:00 PM',
      },
    ],
    cityMapsFallbackUrl:
      'https://www.google.com/maps/search/?api=1&query=2104A+Grant+Road%2C+Regina%2C+SK',
  },

  footer: {
    summary:
      'Authentic Indian snacks, hot tea, and chilled beverages at 2104A Grant Road in Regina, Saskatchewan. Call or WhatsApp 306-351-2130.',
  },
};
