import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { FIRST_DAY, LAST_DAY, getMadridDateTime, serverNow } from '@/lib/dates';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const request = await headers();
  const host = request.get('host') ?? 'localhost:3000';
  const base = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : (host.startsWith('localhost') || host.startsWith('127.0.0.1') ? 'http://' : 'https://') + host);
  const today = getMadridDateTime(serverNow()).date;
  const paths = ['/', '/calendario', '/privacidad'];
  for (const day = new Date(FIRST_DAY + 'T12:00:00Z'); ; day.setUTCDate(day.getUTCDate() + 1)) {
    const iso = day.toISOString().slice(0, 10);
    if (iso > today || iso > LAST_DAY) break;
    paths.push('/dia/' + iso);
  }
  return paths.map(path => ({url: new URL(path, base).href}));
}
