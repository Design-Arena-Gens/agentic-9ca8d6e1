import type { Metadata } from 'next';
import { isRTL, type Lang, languages } from '@lib/i18n';
import LanguageSelector from '@components/LanguageSelector';
import Link from 'next/link';

export const metadata: Metadata = { };

export default function LangLayout({ params, children }: { params: { lang: Lang }, children: React.ReactNode }) {
  const lang = (params.lang || 'en') as Lang;
  const dir = isRTL(lang) ? 'rtl' : 'ltr';
  return (
    <div className={dir === 'rtl' ? 'rtl' : ''}>
      <div className="container">
        <div className="header">
          <Link href={`/${lang}`}><h1 style={{margin:0}}>Gita</h1></Link>
          <div style={{display:'flex',gap:10,alignItems:'center'}}>
            <span className="badge">{languages.find(l=>l.code===lang)?.name}</span>
            <LanguageSelector current={lang} />
          </div>
        </div>
        {children}
        <div className="footer">? {new Date().getFullYear()} Essence & Everyday</div>
      </div>
    </div>
  );
}
