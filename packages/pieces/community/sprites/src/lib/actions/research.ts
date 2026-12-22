import { createAction } from '@activepieces/pieces-framework';
import { spritesAuth } from '../auth';
import { spritesClient } from '../common/client';
import { channelProp, doorArgs, goalProp, titleProp } from '../common/props';

export const research = createAction({
  auth: spritesAuth,
  name: 'research',
  displayName: 'Research',
  description: 'Research competitors and the ads they run, keywords, audiences or AI visibility.',
  classification: 'READ',
  audience: 'both',
  aiMetadata: {
    description: 'Asks Sprites to research competitors and the ads they run on Google, Meta, TikTok and LinkedIn, keywords, audiences, market trends or AI visibility, and returns the findings as text. Read-only: it changes nothing in any account.',
    idempotent: true,
  },
  props: {
    channel: channelProp,
    goal: goalProp('What to research, written to stand on its own, e.g. "What ads is Allbirds running on Meta right now?"'),
    title: titleProp,
  },
  async run(context) {
    const { channel, goal, title } = context.propsValue;
    return spritesClient.callTool({
      auth: context.auth,
      name: 'research',
      args: doorArgs({ channel, goal, title: title ?? undefined, today: spritesClient.todayUtc() }),
    });
  },
});
