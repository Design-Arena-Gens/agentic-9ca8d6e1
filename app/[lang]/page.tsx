import { quoteOfTheDay } from '@data/quotes';
import { chapters } from '@data/gita';
import Link from 'next/link';
import type { Lang } from '@lib/i18n';

export default function HomeLang({ params }: { params: { lang: Lang } }) {
  const lang = params.lang;
  const q = quoteOfTheDay(lang);
  return (
    <main>
      <div className="card" style={{marginBottom:16}}>
        <div className="quote">?{q.text}?</div>
      </div>
      <div className="grid">
        {chapters.map(ch => (
          <div key={ch.id} className="card">
            <div className="chapterTitle">{ch.title[lang]}</div>
            <div style={{color:'#a0a0b3',marginBottom:8}}>{ch.idea[lang]}</div>
            <Link href={`/${lang}/chapter/${ch.id}`} className="btn">Open</Link>
          </div>
        ))}
      </div>
    </main>
  );
}
