import { Lang } from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Footer({ lang, onChangeLang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-plum/10 bg-plum text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <div className="inline-block rounded-2xl bg-white px-3.5 py-2">
            <img src="/logo.png" alt="PlixiPlay" className="h-9 w-auto" />
          </div>
          <p className="mt-4 max-w-sm text-sm text-white/75">{t.footer.tagline}</p>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-display text-sm font-bold tracking-wider text-sunny uppercase">
            {t.footer.linksTitle}
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <a href="#models" className="hover:text-sunny">
                {t.nav.models}
              </a>
            </li>
            <li>
              <a href="#games" className="hover:text-sunny">
                {t.nav.games}
              </a>
            </li>
            <li>
              <a href="#branding" className="hover:text-sunny">
                {t.nav.branding}
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-sunny">
                {t.nav.pricing}
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-sunny">
                {t.nav.faq}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-display text-sm font-bold tracking-wider text-sunny uppercase">
            {t.footer.contactTitle}
          </h4>
          <p className="mt-3 text-sm text-white/80">
            <a href="mailto:hello@plixiplay.com" className="hover:text-sunny">
              hello@plixiplay.com
            </a>
          </p>
          <p className="mt-1 text-sm text-white/60">plixiplay.com</p>

          <div className="mt-5 inline-flex rounded-full border border-white/20 p-0.5">
            <button
              type="button"
              onClick={() => onChangeLang('no')}
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                lang === 'no' ? 'bg-sunny text-plum' : 'text-white/75'
              }`}
            >
              Norsk
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                lang === 'en' ? 'bg-sunny text-plum' : 'text-white/75'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {year} PlixiPlay. {t.footer.rights}
      </div>
    </footer>
  );
}
