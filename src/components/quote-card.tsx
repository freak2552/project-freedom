import { getQuoteOfTheDay } from '@/lib/quote';

export async function QuoteCard() {
  const quote = await getQuoteOfTheDay();

  return (
    <section className="rounded-2xl border border-amber-500/50 bg-[#FFF8DC] p-5 shadow-sm dark:border-amber-800 dark:bg-amber-950/50">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-stone-600 dark:text-stone-400">
        Quote of the day
      </p>
      <blockquote className="mt-2 text-base italic text-emerald-950 dark:text-amber-50">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <p className="mt-2 text-sm text-stone-700 dark:text-stone-300">— {quote.author}</p>
    </section>
  );
}
