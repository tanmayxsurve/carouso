// This file is deprecated. Use PLATFORMS from '@/app/lib/types/platforms' instead.
// Keeping this for backward compatibility with any existing imports.

import { PLATFORMS as NEW_PLATFORMS, type PlatformId } from '../types/platforms';

export const PLATFORMS = NEW_PLATFORMS;
export const DEFAULT_PLATFORM: PlatformId = 'instagram_feed_portrait';
