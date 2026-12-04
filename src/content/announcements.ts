/**
 * ============================================================================
 * SPICED SPOON — ANNOUNCEMENTS & PROMOTIONS
 * ============================================================================
 * Publish verified opening dates, special offers, or seasonal updates here.
 * Leave `announcements` empty until official updates are posted by the business.
 */

export interface AnnouncementItem {
  id: string;
  title: string;
  dateLabel?: string;
  summary: string;
  imagePath?: string;
  imageAlt?: string;
  linkUrl?: string;
  linkLabel?: string;
}

export const announcements: AnnouncementItem[] = [];
