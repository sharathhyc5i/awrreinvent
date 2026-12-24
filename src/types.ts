
export type Announcement = {
  id: string;
  title: string;
  category: string;
  description: string;
  status: string;
  day: 1 | 2;
  date: string;
  sourceUrl: string;
  sourceLabel: string;
  verified: boolean;
};

export type PageId =
  | "overview"
  | "insights"
  | "strategy"
  | "microsoft"
  | "announcements"
  | "product-launches"
  | "feature-enhancements"
  | "partnerships"
  | "customer-announcements"
  | "roadmap";