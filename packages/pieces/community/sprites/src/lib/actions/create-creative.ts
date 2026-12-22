import { createAction } from '@activepieces/pieces-framework';
import { spritesAuth } from '../auth';
import { spritesClient } from '../common/client';
import { channelProp, doorArgs, goalProp, titleProp } from '../common/props';

export const createCreative = createAction({
  auth: spritesAuth,
  name: 'create_creative',
  displayName: 'Create Ad Creative',
  description: 'Draft ad copy, headlines, briefs for image or video ads, or a video ad, for review in Sprites.',
  classification: 'WRITE',
  audience: 'both',
  aiMetadata: {
    description: 'Asks Sprites to draft ad copy, headlines, descriptions, creative concepts or a video ad. Drafts come back for the user to edit and approve in Sprites; nothing is published by this action.',
    idempotent: false,
  },
  props: {
    channel: channelProp,
    goal: goalProp('What to create, e.g. "Write 5 Meta ad headlines for our winter sale."'),
    title: titleProp,
  },
  async run(context) {
    const { channel, goal, title } = context.propsValue;
    return spritesClient.callTool({
      auth: context.auth,
      name: 'create_creative',
      args: doorArgs({ channel, goal, title: title ?? undefined, today: spritesClient.todayUtc() }),
    });
  },
});
