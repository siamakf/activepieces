import { createAction } from '@activepieces/pieces-framework';
import { spritesAuth } from '../auth';
import { spritesClient } from '../common/client';
import { channelProp, doorArgs, goalProp, titleProp } from '../common/props';

export const analyzePerformance = createAction({
  auth: spritesAuth,
  name: 'analyze',
  displayName: 'Analyze Performance',
  description: 'Report on ad and SEO performance: spend, ROAS, CPA, conversions, period comparisons.',
  classification: 'READ',
  audience: 'both',
  aiMetadata: {
    description: 'Asks Sprites for a performance report on the connected Google Ads, Meta, Microsoft, LinkedIn, TikTok or Reddit ad accounts, or SEO, and returns the numbers with a short written read. Read-only.',
    idempotent: true,
  },
  props: {
    channel: channelProp,
    goal: goalProp('The question, naming the campaign, channel and period, e.g. "How did my Google Ads campaigns do last week compared with the week before?"'),
    title: titleProp,
  },
  async run(context) {
    const { channel, goal, title } = context.propsValue;
    return spritesClient.callTool({
      auth: context.auth,
      name: 'analyze',
      args: doorArgs({ channel, goal, title: title ?? undefined, today: spritesClient.todayUtc() }),
    });
  },
});
