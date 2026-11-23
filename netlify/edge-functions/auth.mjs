// Free-plan password protection: browser login box in front of the whole site (page and /api/board).
// Set SITE_USERNAME and SITE_PASSWORD in Netlify environment variables.
export default async (request, context) => {
  const user = Netlify.env.get('SITE_USERNAME');
  const pass = Netlify.env.get('SITE_PASSWORD');
  if (!user || !pass) {
    return new Response('Site password is not configured.', { status: 503 });
  }
  const header = request.headers.get('authorization') || '';
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6));
      const i = decoded.indexOf(':');
      const u = decoded.slice(0, i);
      const p = decoded.slice(i + 1);
      if (safeEqual(u, user) && safeEqual(p, pass)) return context.next();
    } catch (e) { /* fall through to 401 */ }
  }
  return new Response('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Project hub", charset="UTF-8"', 'Cache-Control': 'no-store' },
  });
};

function safeEqual(a, b) {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) d |= (x[i] || 0) ^ (y[i] || 0);
  return d === 0;
}

export const config = { path: '/*' };
