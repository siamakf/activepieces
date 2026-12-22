import { Property } from '@activepieces/pieces-framework';

const CHANNELS: { label: string; value: string }[] = [
  { label: 'Not stated (Sprites decides)', value: 'unknown' },
  { label: 'Google Ads', value: 'google_ads' },
  { label: 'Meta Ads (Facebook and Instagram)', value: 'meta_ads' },
  { label: 'LinkedIn Ads', value: 'linkedin_ads' },
  { label: 'Microsoft Ads', value: 'microsoft_ads' },
  { label: 'TikTok Ads', value: 'tiktok_ads' },
  { label: 'Reddit Ads', value: 'reddit_ads' },
  { label: 'SEO and website', value: 'seo_web' },
  { label: 'Organic social', value: 'social' },
  { label: 'Shopify', value: 'shopify' },
  { label: 'Google Business Profile', value: 'gbp' },
  { label: 'Two or more channels', value: 'all' },
];

export const channelProp = Property.StaticDropdown({
  displayName: 'Channel',
  description: 'The ad platform or channel the request is about.',
  required: true,
  defaultValue: 'unknown',
  options: { options: CHANNELS },
});

export const goalProp = (description: string) =>
  Property.LongText({
    displayName: 'Request',
    description,
    required: true,
  });

export const titleProp = Property.ShortText({
  displayName: 'Title',
  description: 'A short label for the task in your Sprites workspace (60 characters at most).',
  required: false,
});

/** The door tools' shared arguments, with a title derived from the request when none is given. */
export function doorArgs(params: { channel: string; goal: string; title?: string; today: string }): Record<string, unknown> {
  const title = (params.title?.trim() || params.goal.trim()).slice(0, 60);
  return { channel: params.channel, title, goal: params.goal, today: params.today };
}
