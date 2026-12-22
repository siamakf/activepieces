import { createAction, Property } from '@activepieces/pieces-framework';
import { spritesAuth } from '../auth';
import { spritesClient } from '../common/client';
import { channelProp, doorArgs, goalProp, titleProp } from '../common/props';

export const runTask = createAction({
  auth: spritesAuth,
  name: 'run_task',
  displayName: 'Run Task',
  description: 'Hand Sprites any other ads, SEO or AI-visibility task; it works out the steps.',
  classification: 'WRITE',
  audience: 'both',
  aiMetadata: {
    description:
      'Hands Sprites a free-form task across Google, Meta, Microsoft, LinkedIn, Reddit and TikTok Ads, SEO, AI visibility, organic social, Shopify or Google Business Profile. Sprites plans the steps; any change to an account is queued as an approval card in Sprites, never applied by this action. Long tasks return a run id to check with Get Task Status.',
    idempotent: false,
  },
  props: {
    channel: channelProp,
    intent: Property.StaticDropdown({
      displayName: 'Kind of task',
      required: true,
      defaultValue: 'other',
      options: {
        options: [
          { label: 'Other', value: 'other' },
          { label: 'Analyze', value: 'analyze' },
          { label: 'Optimize', value: 'optimize' },
          { label: 'Research', value: 'research' },
          { label: 'Creative', value: 'creative' },
          { label: 'Launch a campaign', value: 'launch' },
          { label: 'Make a change', value: 'change' },
          { label: 'Schedule', value: 'schedule' },
        ],
      },
    }),
    goal: goalProp('The task, written to stand on its own, e.g. "Set up a Performance Max campaign for our new spring collection with a $50 daily budget."'),
    title: titleProp,
  },
  async run(context) {
    const { channel, intent, goal, title } = context.propsValue;
    return spritesClient.callTool({
      auth: context.auth,
      name: 'run_task',
      args: { ...doorArgs({ channel, goal, title: title ?? undefined, today: spritesClient.todayUtc() }), intent },
    });
  },
});
