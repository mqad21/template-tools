import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  request: VercelRequest,
  response: VercelResponse
) {
  const rawUrl = request.url ?? '';
  const withoutPrefix = rawUrl.replace(/^\/api\/sso/, '');
  const targetUrl = `https://sso.bps.go.id${withoutPrefix}`;

  try {
    const method = request.method || 'GET';
    const contentTypeHeader = (request.headers['content-type'] as string) || 'application/x-www-form-urlencoded';

    const fetchOptions: RequestInit = {
      method,
      headers: {
        'Content-Type': contentTypeHeader,
        'Accept': 'application/json, text/plain, */*',
        'User-Agent': (request.headers['user-agent'] as string) || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
    };

    if (method !== 'GET' && method !== 'HEAD' && request.body !== undefined) {
      if (typeof request.body === 'string') {
        fetchOptions.body = request.body;
      } else if (contentTypeHeader.includes('application/x-www-form-urlencoded')) {
        fetchOptions.body = new URLSearchParams(request.body as Record<string, string>).toString();
      } else {
        fetchOptions.body = JSON.stringify(request.body);
      }
    }

    const remoteRes = await fetch(targetUrl, fetchOptions);
    const resContentType = remoteRes.headers.get('content-type') ?? '';
    const status = remoteRes.status;

    if (resContentType.includes('application/json')) {
      const data = await remoteRes.json();
      return response.status(status).json(data);
    }

    const text = await remoteRes.text();
    response.setHeader('Content-Type', resContentType || 'text/plain');
    return response.status(status).send(text);
  } catch (error: any) {
    return response.status(500).json({ error: error.message || 'SSO Proxy Error' });
  }
}
