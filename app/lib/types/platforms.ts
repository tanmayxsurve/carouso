export type PlatformConfig = {
  id: PlatformId;
  platform: string;
  type: string;
  ratio: string;
  width: number;
  height: number;
  gradient: string;
};

export type PlatformId =
  | 'instagram_feed_portrait'
  | 'instagram_feed_square'
  | 'instagram_stories'
  | 'tiktok_video'
  | 'linkedin_portrait'
  | 'linkedin_square'
  | 'facebook_feed_portrait'
  | 'facebook_feed_square'
  | 'threads_portrait';

export const PLATFORMS: Record<PlatformId, PlatformConfig> = {
  instagram_feed_portrait: {
    id: 'instagram_feed_portrait',
    platform: 'Instagram',
    type: 'Feed Portrait',
    ratio: '4:5',
    width: 1080,
    height: 1350,
    gradient: 'from-amber-400 via-rose-500 to-fuchsia-600',
  },
  instagram_feed_square: {
    id: 'instagram_feed_square',
    platform: 'Instagram',
    type: 'Feed Square',
    ratio: '1:1',
    width: 1080,
    height: 1080,
    gradient: 'from-amber-400 via-rose-500 to-fuchsia-600',
  },
  instagram_stories: {
    id: 'instagram_stories',
    platform: 'Instagram',
    type: 'Stories',
    ratio: '9:16',
    width: 1080,
    height: 1920,
    gradient: 'from-amber-400 via-rose-500 to-fuchsia-600',
  },
  tiktok_video: {
    id: 'tiktok_video',
    platform: 'TikTok',
    type: 'Video',
    ratio: '9:16',
    width: 1080,
    height: 1920,
    gradient: 'from-cyan-400 via-blue-500 to-purple-600',
  },
  linkedin_portrait: {
    id: 'linkedin_portrait',
    platform: 'LinkedIn',
    type: 'Portrait',
    ratio: '4:5',
    width: 1080,
    height: 1350,
    gradient: 'from-blue-500 to-blue-600',
  },
  linkedin_square: {
    id: 'linkedin_square',
    platform: 'LinkedIn',
    type: 'Square',
    ratio: '1:1',
    width: 1080,
    height: 1080,
    gradient: 'from-blue-500 to-blue-600',
  },
  facebook_feed_portrait: {
    id: 'facebook_feed_portrait',
    platform: 'Facebook',
    type: 'Feed Portrait',
    ratio: '4:5',
    width: 1080,
    height: 1350,
    gradient: 'from-blue-400 to-blue-600',
  },
  facebook_feed_square: {
    id: 'facebook_feed_square',
    platform: 'Facebook',
    type: 'Feed Square',
    ratio: '1:1',
    width: 1080,
    height: 1080,
    gradient: 'from-blue-400 to-blue-600',
  },
  threads_portrait: {
    id: 'threads_portrait',
    platform: 'Threads',
    type: 'Portrait',
    ratio: '4:5',
    width: 1080,
    height: 1350,
    gradient: 'from-slate-800 to-slate-900',
  },
};
