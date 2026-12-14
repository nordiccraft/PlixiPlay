import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Lang } from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  const links = [
    { href: '#models', label: t.models },
    { href: '#games', label: t.games },
    { href: '#branding', label: t.branding },
    { href: '#pricing', label: t.pricing },
    { href: '#faq', label: t.faq },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-plum/10 bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2 focus:outline-none">
          <img
            src="/logo.png"
            alt="PlixiPlay"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-plum/80 transition hover:text-coral"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div
            className="inline-flex rounded-full border-2 border-plum/15 bg-warm p-0.5"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => onChangeLang('no')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                lang === 'no'
                  ? 'bg-plum text-white'
                  : 'text-plum/70 hover:text-plum'
              }`}
            >
              NO
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                lang === 'en'
                  ? 'bg-plum text-white'
                  : 'text-plum/70 hover:text-plum'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className="rounded-full border-2 border-plum bg-sunny px-5 py-2 text-sm font-bold text-plum plixi-pop-shadow-sm transition hover:-translate-y-0.5 hover:bg-sunny-soft active:translate-y-0"
          >
            {t.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <div className="inline-flex rounded-full border border-plum/20 bg-warm p-0.5">
            <button
              type="button"
              onClick={() => onChangeLang('no')}
              className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                lang === 'no' ? 'bg-plum text-white' : 'text-plum/70'
              }`}
            >
              NO
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                lang === 'en' ? 'bg-plum text-white' : 'text-plum/70'
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-xl border border-plum/15 p-2 text-plum"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-plum/10 bg-canvas px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-base font-semibold text-plum hover:bg-warm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full border-2 border-plum bg-sunny px-5 py-2.5 text-center text-sm font-bold text-plum plixi-pop-shadow-sm"
            >
              {t.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
