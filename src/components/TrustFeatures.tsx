import { BarChart3, Film, Headphones, Lock, Sparkles, WifiOff } from 'lucide-react';
import { Lang } from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

interface TrustFeaturesProps {
  lang: Lang;
}

export function TrustFeatures({ lang }: TrustFeaturesProps) {
  const t = TRANSLATIONS[lang].trust;
  const icons = [Sparkles, Lock, WifiOff, Headphones, Film, BarChart3];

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
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, idx) => {
            const Icon = icons[idx] ?? Sparkles;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-plum/10 bg-white p-6 plixi-card-shadow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sunny/30 text-plum">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-plum">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-plum/75">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
