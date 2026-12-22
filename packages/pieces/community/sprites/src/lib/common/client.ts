import { AppConnectionValueForAuthProperty } from '@activepieces/pieces-framework';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { SPRITES_MCP_URL, spritesAuth } from '../auth';

export type SpritesAuthValue = AppConnectionValueForAuthProperty<typeof spritesAuth>;

type ToolResult = Awaited<ReturnType<Client['callTool']>>;

export type SpritesToolOutput = {
  text: string;
  runId: string | null;
  structured: unknown;
};

/** Calls one tool on the Sprites MCP server with the connection's access token. */
async function callTool(params: {
  auth: SpritesAuthValue;
  name: string;
  args: Record<string, unknown>;
  serverUrl?: string;
}): Promise<SpritesToolOutput> {
  const transport = new StreamableHTTPClientTransport(new URL(params.serverUrl ?? SPRITES_MCP_URL), {
    requestInit: { headers: { Authorization: `Bearer ${params.auth.access_token}` } },
  });
  const client = new Client({ name: 'activepieces-sprites', version: '0.0.1' });
  await client.connect(transport);
  try {
    const result = await client.callTool({ name: params.name, arguments: params.args });
    const text = textOf(result);
    if (result.isError === true) {
      throw new Error(text || `Sprites tool "${params.name}" returned an error.`);
    }
    const structured = result.structuredContent ?? null;
    return { text, runId: runIdOf(structured), structured };
  } finally {
    await client.close();
  }
}

function textOf(result: ToolResult): string {
  const content = Array.isArray(result.content) ? result.content : [];
  return content
    .map((block) => (isRecord(block) && block['type'] === 'text' && typeof block['text'] === 'string' ? block['text'] : ''))
    .filter((part) => part.length > 0)
    .join('\n\n');
}

/** The run id Sprites reports for work that keeps going after the call returns, if any. */
function runIdOf(structured: unknown): string | null {
  if (!isRecord(structured)) return null;
  const direct = structured['runId'];
  if (typeof direct === 'string' && direct.length > 0) return direct;
  const run = structured['run'];
  if (isRecord(run) && typeof run['runId'] === 'string' && run['runId'].length > 0) return run['runId'];
  return null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Today's date as YYYY-MM-DD in UTC; Sprites resolves relative periods from it. */
function todayUtc(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export const spritesClient = { callTool, todayUtc };
