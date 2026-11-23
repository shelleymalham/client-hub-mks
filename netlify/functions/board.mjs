// Reads the board data that the project hub writes to a Notion page and serves it at /api/board.
const NOTION = 'https://api.notion.com/v1';

async function readBlocks(pageId, token) {
  const out = [];
  let cursor;
  do {
    const url = new URL(`${NOTION}/blocks/${pageId}/children`);
    url.searchParams.set('page_size', '100');
    if (cursor) url.searchParams.set('start_cursor', cursor);
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, 'Notion-Version': '2022-06-28' },
    });
    if (!res.ok) throw new Error(`Notion responded ${res.status}`);
    const json = await res.json();
    out.push(...json.results);
    cursor = json.has_more ? json.next_cursor : undefined;
  } while (cursor);
  return out;
}

export default async () => {
  const token = process.env.NOTION_TOKEN;
  const pageId = process.env.NOTION_PAGE_ID;
  if (!token || !pageId) {
    return Response.json({ error: 'Missing NOTION_TOKEN or NOTION_PAGE_ID' }, { status: 500 });
  }
  try {
    const blocks = await readBlocks(pageId, token);
    const code = blocks.find((b) => b.type === 'code');
    if (!code) throw new Error('No code block found on the Notion page');
    const text = code.code.rich_text.map((t) => t.plain_text).join('');
    const data = JSON.parse(text);
    if (!data || !data.meta) throw new Error('Board data looks wrong');
    return Response.json(data, {
      headers: { 'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch (err) {
    return Response.json({ error: String(err.message || err) }, { status: 502 });
  }
};

export const config = { path: '/api/board' };
