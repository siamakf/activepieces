import { createPiece, PieceCategory } from '@activepieces/pieces-framework';
import { analyzePerformance } from './lib/actions/analyze';
import { createCreative } from './lib/actions/create-creative';
import { getTaskStatus } from './lib/actions/get-task-status';
import { optimizeAccount } from './lib/actions/optimize';
import { research } from './lib/actions/research';
import { runTask } from './lib/actions/run-task';
import { spritesAuth } from './lib/auth';

export const sprites = createPiece({
  displayName: 'Sprites',
  description:
    'AI ads agent for Google Ads, Meta, LinkedIn, Microsoft, TikTok and Reddit Ads: research, reporting, audits and ad creative, with every account change approved in Sprites.',
  auth: spritesAuth,
  minimumSupportedRelease: '0.92.4',
  logoUrl: 'https://cdn.activepieces.com/pieces/sprites.png',
  authors: ['siamakf'],
  categories: [PieceCategory.MARKETING, PieceCategory.ARTIFICIAL_INTELLIGENCE],
  actions: [research, analyzePerformance, optimizeAccount, createCreative, runTask, getTaskStatus],
  triggers: [],
});
