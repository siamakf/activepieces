import { createAction } from '@activepieces/pieces-framework';
import { spritesAuth } from '../auth';
import { spritesClient } from '../common/client';
import { channelProp, doorArgs, goalProp, titleProp } from '../common/props';

export const optimizeAccount = createAction({
  auth: spritesAuth,
  name: 'optimize',
  displayName: 'Audit and Optimize Account',
  description: 'Audit an ad account for wasted spend and fixes; recommended changes are queued for approval in Sprites.',
  classification: 'WRITE',
  audience: 'both',
  aiMetadata: {
    description: 'Asks Sprites to audit a connected ad account and recommend fixes. It reports findings and queues any recommended changes as approval cards in the user\'s Sprites workspace; nothing changes in the ad account until the user approves it there.',
    idempotent: false,
  },
  props: {
    channel: channelProp,
    goal: goalProp('What to audit or optimize, e.g. "Audit my Google Ads account and find wasted spend."'),
    title: titleProp,
  },
  async run(context) {
    const { channel, goal, title } = context.propsValue;
    return spritesClient.callTool({
      auth: context.auth,
      name: 'optimize',
      args: doorArgs({ channel, goal, title: title ?? undefined, today: spritesClient.todayUtc() }),
    });
  },
});
