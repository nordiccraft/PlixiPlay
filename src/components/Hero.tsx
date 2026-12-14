import { useState } from 'react';
import { ArrowRight, CheckCircle2, Gamepad2, RotateCcw, Sparkles } from 'lucide-react';
import { HARDWARE_MODELS, Lang, ModelId } from '../data/pricing';
import { GAMES_CATALOG } from '../data/games';
import { TRANSLATIONS } from '../i18n/translations';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang].hero;
  const [previewModel, setPreviewModel] = useState<ModelId>('pro');
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const previewGames = GAMES_CATALOG.slice(0, 6);
  const activeGame = previewGames.find((g) => g.id === activeGameId) ?? null;

  const sizeScaleMap: Record<ModelId, string> = {
    plixiplay: 'max-w-[360px]',
    pro: 'max-w-[420px]',
    promax: 'max-w-[480px]',
  };

  const activeModelObj = HARDWARE_MODELS.find((m) => m.id === previewModel)!;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-warm via-canvas to-canvas pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-sunny/25 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-coral/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-white px-3.5 py-1.5 text-xs font-bold tracking-wide text-plum shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-coral" />
            <span>{t.eyebrow}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl leading-tight font-bold tracking-tight text-plum sm:text-5xl lg:text-6xl">
            {t.titleLead}{' '}
            <span className="relative inline-block text-coral">
              {t.titleHighlight}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 14"
                className="absolute -bottom-1.5 left-0 w-full text-sunny"
                fill="none"
              >
                <path
                  d="M3 10C62 2 158 2 217 10"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-plum/80 sm:text-lg">
            {t.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full border-2 border-plum bg-sunny px-7 py-3.5 text-base font-bold text-plum plixi-pop-shadow transition hover:-translate-y-0.5 hover:bg-sunny-soft active:translate-y-0"
            >
              <span>{t.primaryCta}</span>
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#games"
              className="inline-flex items-center gap-2 rounded-full border-2 border-plum/20 bg-white px-6 py-3.5 text-base font-bold text-plum transition hover:border-plum hover:bg-warm"
            >
              <Gamepad2 className="h-5 w-5 text-electric" />
              <span>{t.secondaryCta}</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-lg">
            {t.trustChips.map((chip) => (
              <div
                key={chip}
                className="flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2 text-xs font-semibold text-plum shadow-xs ring-1 ring-plum/10 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{chip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive PlixiPlay Kiosk Mockup */}
        <div className="flex flex-col items-center lg:col-span-6">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
            {HARDWARE_MODELS.map((m) => {
              const active = previewModel === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPreviewModel(m.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'border-plum bg-plum text-white shadow-sm'
                      : 'border-plum/20 bg-white text-plum/75 hover:border-plum/50'
                  }`}
                >
                  {m.name} ({lang === 'no' ? m.sizeInches : m.sizeLabel})
                </button>
              );
            })}
          </div>

          <div
            className={`w-full transition-all duration-300 ${sizeScaleMap[previewModel]}`}
          >
            {/* Outer Commercial Android Kiosk Bezel */}
            <div className="rounded-[28px] border-4 border-plum bg-plum p-3.5 plixi-card-shadow sm:p-4">
              {/* Top bezel bar */}
              <div className="mb-2.5 flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-sunny" />
                  <span className="text-[11px] font-bold tracking-wide text-white/90">
                    {activeModelObj.name} ·{' '}
                    {lang === 'no' ? activeModelObj.sizeInches : activeModelObj.sizeLabel}
                  </span>
                </div>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-sunny-soft">
                  {t.mockupTapHint}
                </span>
              </div>

              {/* Screen Surface */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50 via-white to-sky-50 p-4">
                {!activeGame ? (
                  <>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src="/logo.png" alt="PlixiPlay" className="h-6 w-auto" />
                      </div>
                      <span className="rounded-full bg-sunny/30 px-2.5 py-0.5 text-[11px] font-bold text-plum">
                        {t.mockupHeader}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      {previewGames.map((game) => (
                        <button
                          key={game.id}
                          type="button"
                          onClick={() => {
                            setActiveGameId(game.id);
                            setScore(1);
                          }}
                          className={`group flex flex-col items-center justify-center rounded-2xl border-2 border-plum/15 bg-gradient-to-br ${game.gradient} p-3 text-white shadow-sm transition hover:-translate-y-0.5 hover:border-plum`}
                        >
                          <span className="text-2xl transition-transform group-hover:scale-110 sm:text-3xl">
                            {game.emoji}
                          </span>
                          <span className="mt-1.5 line-clamp-1 text-[11px] font-bold">
                            {lang === 'no' ? game.titleNo : game.titleEn}
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex min-h-[212px] flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-plum/10 px-2.5 py-1 text-[11px] font-bold text-plum">
                        {t.mockupPlaying}:{' '}
                        {lang === 'no' ? activeGame.titleNo : activeGame.titleEn}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveGameId(null)}
                        className="inline-flex items-center gap-1 rounded-full bg-plum px-2.5 py-1 text-[11px] font-bold text-white hover:bg-plum-light"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>{t.mockupBack}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setScore((s) => s + 1)}
                      className={`my-3 flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-plum bg-gradient-to-br ${activeGame.gradient} p-4 text-white transition active:scale-95`}
                    >
                      <span className="text-5xl">{activeGame.emoji}</span>
                      <span className="mt-2 font-display text-xl font-bold">
                        {lang === 'no' ? 'Trykk for poeng!' : 'Tap to score!'}
                      </span>
                      <span className="mt-1 rounded-full bg-white/25 px-3 py-0.5 text-xs font-bold">
                        ★ {score}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Camera/Sensor bar */}
              <div className="mt-2.5 flex justify-center">
                <div className="h-1.5 w-14 rounded-full bg-white/20" />
              </div>
            </div>

            {/* Stand shadow */}
            <div className="mx-auto h-3 w-28 rounded-b-xl bg-plum/85" />
            <div className="mx-auto h-2 w-44 rounded-full bg-plum/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
