import { OAuth2GrantType, PieceAuth } from '@activepieces/pieces-framework';

export const SPRITES_MCP_URL = 'https://mcp.sprites.ai/mcp';

export const spritesAuth = PieceAuth.OAuth2({
  description: 'Connect your Sprites account. Sprites never applies a change to an ad account from a flow: it queues it as an approval card in your Sprites workspace.',
  authUrl: 'https://codegen-backend.sprites.ai/oauth/authorize',
  tokenUrl: 'https://codegen-backend.sprites.ai/oauth/token',
  required: true,
  scope: ['sprites.read', 'sprites.write'],
  grantType: OAuth2GrantType.AUTHORIZATION_CODE,
  pkce: true,
  pkceMethod: 'S256',
  // The token's audience: the Sprites MCP server the actions call.
  extra: { resource: SPRITES_MCP_URL },
});
