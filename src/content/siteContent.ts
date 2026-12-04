/**
 * ============================================================================
 * SPICED SPOON — BUSINESS INFORMATION & COPY CONFIGURATION
 * ============================================================================
 * Edit this file to update business details, contact information, opening
 * hours, social media links, and website copy without modifying components.
 *
 * Leave optional contact fields as `null` until they are officially confirmed.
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
    /** Exact street address when confirmed, e.g. "1234 Albert Street, Regina, SK" */
    streetAddress: string | null;
    /** Optional Google Maps URL; if null and streetAddress is set, one is built automatically */
    mapsUrl: string | null;
    /** Confirmed telephone number, e.g. "(306) 555-0140" */
    phone: string | null;
    /** Confirmed business email, e.g. "hello@spicedspoon.ca" — enables the email inquiry composer */
    email: string | null;
    /** Confirmed opening hours; leave empty until opening hours are finalized */
    openingHours: OpeningHourRow[];
    /** General city-level map search used until an exact street address is added */
    cityMapsFallbackUrl: string;
  };
  footer: {
    summary: string;
  };
}

export const siteContent: SiteContent = {
  businessName: 'Spiced Spoon',
  cityRegion: 'Regina, Saskatchewan, Canada',
  logoPath: 'images/branding/spiced-spoon-logo.svg',
  logoAlt: 'Spiced Spoon emblem',

  social: {
    instagramUrl: 'https://www.instagram.com/spicedspoon/',
    instagramHandle: '@spicedspoon',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61596132060531&sk=photos',
    facebookLabel: 'Spiced Spoon on Facebook',
  },

  hero: {
    eyebrow: 'Regina, Saskatchewan · Newly Opening',
    headline: 'Spiced Spoon',
    description:
      'A newly opening local food business in Regina, Saskatchewan. Follow our official Instagram and Facebook pages for upcoming menu releases, opening details, and kitchen updates.',
    primaryCtaLabel: 'View Menu',
    secondaryCtaLabel: 'Explore Gallery',
    imagePath: 'images/food/hero-spiced-table.jpg',
    imageAlt:
      'Editorial dining table spread with spiced ceramic bowls, fresh herbs, flatbread, and whole spices in brass dishes',
  },

  about: {
    heading: 'Preparing to welcome Regina',
    lead: 'Spiced Spoon is a new local food venture preparing to open in Regina, Saskatchewan.',
    paragraphs: [
      'As we finalize our kitchen preparations, menu lineup, and opening schedule, this site brings together everything guests need in one clean place—from upcoming menu previews to direct links to our social channels.',
      'Full details on our signature dishes, culinary background, and opening day announcements will be published directly from our official Instagram and Facebook updates.',
    ],
    imagePath: 'images/gallery/handcrafted-spice-craft.jpg',
    imageAlt:
      'Handcrafted wooden tasting spoon alongside whole cardamom pods, cinnamon sticks, dried red chillies, and ground spices on dark slate',
    highlights: [
      {
        title: 'Local to Regina',
        detail: 'Built to serve our neighbours across Regina, Saskatchewan with welcoming hospitality.',
      },
      {
        title: 'Thoughtful Preparation',
        detail: 'Menu selections, ingredients, and pricing will be shared clearly here as soon as finalized.',
      },
      {
        title: 'Direct Updates',
        detail: 'Official announcements, photos, and opening news are shared first on Instagram and Facebook.',
      },
    ],
  },

  contact: {
    streetAddress: null,
    mapsUrl: null,
    phone: null,
    email: null,
    openingHours: [],
    cityMapsFallbackUrl: 'https://www.google.com/maps/search/?api=1&query=Regina%2C+Saskatchewan%2C+Canada',
  },

  footer: {
    summary:
      'A newly opening local food business in Regina, Saskatchewan. Connect with us on Instagram and Facebook for opening news and menu updates.',
  },
};
