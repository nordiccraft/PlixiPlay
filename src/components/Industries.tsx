import { Lang } from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

interface IndustriesProps {
  lang: Lang;
}

export function Industries({ lang }: IndustriesProps) {
  const t = TRANSLATIONS[lang].industries;

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold tracking-widest text-coral uppercase">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-plum sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-plum/75">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-plum/10 bg-white p-6 plixi-card-shadow transition hover:-translate-y-1 hover:border-sunny"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-warm text-2xl ring-1 ring-plum/10">
                {item.icon}
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-plum">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-plum/75">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
