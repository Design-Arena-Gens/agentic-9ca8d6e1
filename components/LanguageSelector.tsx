"use client";
import { languages, Lang, isRTL } from '@lib/i18n';
import { useRouter, usePathname } from 'next/navigation';

export default function LanguageSelector({ current }: { current: Lang }) {
  const router = useRouter();
  const pathname = usePathname();

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const lang = e.target.value as Lang;
    const parts = pathname?.split('/') ?? [];
    if (parts[1] && parts[1].length === 2) {
      parts[1] = lang;
    } else {
      parts.splice(1, 0, lang);
    }
    const next = parts.join('/') || `/${lang}`;
    router.push(next);
    if (isRTL(lang)) {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
  }

  return (
    <select className="langSelect" value={current} onChange={onChange} aria-label="Language selector">
      {languages.map(l => (
        <option key={l.code} value={l.code}>{l.name}</option>
      ))}
    </select>
  );
}
