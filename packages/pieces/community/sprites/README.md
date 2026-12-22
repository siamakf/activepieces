# Sprites

[Sprites](https://www.sprites.ai) is an AI ads agent for Google Ads, Meta, LinkedIn, Microsoft Ads, TikTok and Reddit Ads. This piece runs Sprites from a flow: research competitors and keywords, report on ad performance, audit an account, draft ad creative, hand Sprites any other task, and check on a task it started.

## Authentication

OAuth2 with PKCE against `https://codegen-backend.sprites.ai`. Sprites is a public client, so no client secret is checked.

- Activepieces Cloud: client ID `activepieces` (redirect `https://cloud.activepieces.com/redirect`).
- Self-hosted: register a client for your instance's redirect URL with
  `POST https://codegen-backend.sprites.ai/oauth/register` (body `{"client_name":"Activepieces","redirect_uris":["https://<your-host>/redirect"]}`) and use the returned `client_id`; any value works as the secret.

Actions call the Sprites MCP server at `https://mcp.sprites.ai/mcp` with the connection's access token. Changes to an ad account are never applied directly: Sprites queues them as approval cards in the user's Sprites workspace.
