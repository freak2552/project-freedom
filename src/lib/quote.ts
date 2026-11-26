import { cacheLife } from 'next/cache';

export type Quote = { text: string; author: string };

const FALLBACK: Quote = { text: 'Small steps every day add up.', author: 'Unknown' };

export async function getQuoteOfTheDay(): Promise<Quote> {
  'use cache';
  cacheLife('days'); // the result is reused for about a day, then refetched

  try {
    const res = await fetch('https://zenquotes.io/api/today'); // verify this URL and its terms first
    if (!res.ok) return FALLBACK;
    const data: { q: string; a: string }[] = await res.json();
    if (!data[0]) return FALLBACK;
    return { text: data[0].q, author: data[0].a };
  } catch {
    return FALLBACK;
  }
}
