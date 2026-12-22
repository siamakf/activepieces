import { createAction, Property } from '@activepieces/pieces-framework';
import { spritesAuth } from '../auth';
import { spritesClient } from '../common/client';

export const getTaskStatus = createAction({
  auth: spritesAuth,
  name: 'get_task_status',
  displayName: 'Get Task Status',
  description: 'Check a Sprites task by its run id and get its result once it has finished.',
  classification: 'READ',
  audience: 'both',
  aiMetadata: {
    description:
      'Returns the status of a Sprites task started by another Sprites action, by the run id that action returned, and the task result once it has finished. Read-only.',
    idempotent: true,
  },
  props: {
    runId: Property.ShortText({
      displayName: 'Run ID',
      description: 'The run id a previous Sprites action returned.',
      required: true,
    }),
  },
  async run(context) {
    return spritesClient.callTool({
      auth: context.auth,
      name: 'task_status',
      args: { runId: context.propsValue.runId },
    });
  },
});
