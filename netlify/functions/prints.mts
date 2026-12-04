import { getStore } from '@netlify/blobs';

/** Teller van geprinte snoeikalenders. GET geeft de stand, POST telt er één bij. */
export default async (req: Request) => {
  const store = getStore('teller');
  const now = Number((await store.get('prints')) ?? 0) || 0;
  if (req.method === 'POST') {
    await store.set('prints', String(now + 1));
    return Response.json({ count: now + 1 });
  }
  return Response.json({ count: now }, { headers: { 'cache-control': 'no-store' } });
};

export const config = { path: '/api/prints' };
