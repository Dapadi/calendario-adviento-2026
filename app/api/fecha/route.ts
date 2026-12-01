import { getUnlockState, serverNow } from '../../../lib/dates';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export function GET(request: Request): Response {
  const simulation = new URL(request.url).searchParams.get('now');
  let now = serverNow();
  if (simulation && process.env.NODE_ENV !== 'production' && process.env.ALLOW_DATE_SIMULATION === '1') {
    now = new Date(simulation);
    if (!Number.isFinite(now.getTime()) || !/(?:Z|[+-]\d{2}:\d{2})$/i.test(simulation)) {
      return Response.json({ error: 'Invalid simulated instant' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
    }
  }
  return Response.json(getUnlockState(now), { headers: { 'Cache-Control': 'no-store, max-age=0' } });
}
