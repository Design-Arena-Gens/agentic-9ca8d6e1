"use client";
import { useMemo, useState } from 'react';
import Image from 'next/image';
import type { Lang } from '@lib/i18n';
import { chapters } from '@data/gita';
import AudioControls from '@components/AudioControls';
import Link from 'next/link';

export default function ChapterPage({ params }: { params: { lang: Lang, chapter: string } }) {
  const lang = params.lang;
  const id = parseInt(params.chapter, 10);
  const chapter = chapters.find(c => c.id === id);
  const [sectionIndex, setSectionIndex] = useState(0);

  const textForTTS = useMemo(() => {
    if (!chapter) return '';
    const parts: string[] = [];
    parts.push(chapter.title[lang]);
    parts.push(chapter.idea[lang]);
    chapter.sections.forEach((s, i) => {
      parts.push((i+1)+'. '+ s.brief[lang]);
      parts.push(s.narration[lang]);
    });
    return parts.join('. ');
  }, [chapter, lang]);

  if (!chapter) return <div className="card">Not found</div>;

  const s = chapter.sections[sectionIndex];

  return (
    <main>
      <div className="card" style={{marginBottom:16}}>
        <Link href={`/${lang}`} className="badge">? Back</Link>
        <h2 style={{marginTop:6}}>{chapter.title[lang]}</h2>
        <div style={{color:'#a0a0b3'}}>{chapter.idea[lang]}</div>
        <AudioControls text={textForTTS} lang={lang} />
      </div>

      <div className="grid">
        {chapter.sections.map((sec, i) => (
          <div key={i} className="card" onClick={() => setSectionIndex(i)} style={{borderColor: i===sectionIndex? '#8b5cf6':'#252538'}}>
            <div className="section">
              <strong>{sec.brief[lang]}</strong>
              <p style={{marginTop:8}}>{sec.narration[lang]}</p>
              {sec.image && (
                <Image className="responsive" src={sec.image} alt="" width={600} height={360} />
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
