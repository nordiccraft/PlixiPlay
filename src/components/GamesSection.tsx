import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { GameCategory, GAMES_CATALOG } from '../data/games';
import { Lang } from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

interface GamesSectionProps {
  lang: Lang;
}

export function GamesSection({ lang }: GamesSectionProps) {
  const [category, setCategory] = useState<GameCategory>('all');
  const t = TRANSLATIONS[lang].games;

  const filteredGames =
    category === 'all'
      ? GAMES_CATALOG
      : GAMES_CATALOG.filter((g) => g.category === category);

  return (
    <section id="games" className="py-16 sm:py-24">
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

        {/* Safety trust bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {t.safetyPills.map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-900"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              {pill}
            </span>
          ))}
        </div>

        {/* Category filter tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {t.categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'border-plum bg-plum text-white'
                    : 'border-plum/15 bg-white text-plum/75 hover:border-plum/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-plum/10 bg-white plixi-card-shadow transition hover:-translate-y-1"
            >
              <div
                className={`flex h-32 items-center justify-between bg-gradient-to-br ${game.gradient} p-5 text-white`}
              >
                <span className="text-5xl transition-transform duration-300 group-hover:scale-110">
                  {game.emoji}
                </span>
                <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-bold backdrop-blur-xs">
                  {t.agePrefix} {game.ageRange}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-plum">
                  {lang === 'no' ? game.titleNo : game.titleEn}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-plum/75">
                  {lang === 'no' ? game.descNo : game.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs font-medium text-plum/60">
          {t.note}
        </p>
      </div>
    </section>
  );
}
