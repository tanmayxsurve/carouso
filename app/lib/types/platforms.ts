export type PlatformConfig = {
  id: string;
  name: string;
  defaultAspectRatio: number;
  dimensions: { width: number; height: number };
  constraints?: { maxWidth?: number; minHeight?: number };
  exportFormats: ('png' | 'jpg' | 'gif')[];
  description: string;
  icon?: string;
};

export type PlatformId =
  | 'instagram_reels'
  | 'instagram_feed'
  | 'instagram_story'
  | 'tiktok'
  | 'linkedin_post'
  | 'linkedin_carousel'
  | 'twitter_post'
  | 'pinterest_pin';
