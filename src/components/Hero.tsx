import { ArrowRight, CheckCircle2, Gamepad2, Sparkles, Star } from 'lucide-react';
import { HARDWARE_MODELS, Lang, ModelId } from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang].hero;

  const widthClassMap: Record<ModelId, string> = {
    plixiplay: 'w-[28%]',
    pro: 'w-[33%]',
    promax: 'w-[39%]',
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-warm via-canvas to-canvas pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-sunny/25 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-coral/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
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

        {/* Proportional 3-Screen Photo Comparison */}
        <div className="lg:col-span-7">
          <div className="rounded-[28px] border border-plum/15 bg-white/90 p-4 plixi-card-shadow backdrop-blur-xs sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-sm font-bold text-plum sm:text-base">
                {t.sizeCompareTitle}
              </span>
              <span className="text-xs font-semibold text-plum/60">
                {t.sizeCompareSub}
              </span>
            </div>

            <div className="flex items-end gap-2.5 sm:gap-3.5">
              {HARDWARE_MODELS.map((model) => {
                const size = lang === 'no' ? model.sizeInches : model.sizeLabel;
                const badge = lang === 'no' ? model.badgeNo : model.badgeEn;

                return (
                  <a
                    key={model.id}
                    href="#models"
                    className={`group flex flex-col rounded-2xl bg-canvas p-2 transition hover:-translate-y-1 sm:p-2.5 ${
                      widthClassMap[model.id]
                    } ${
                      model.popular
                        ? 'border-2 border-plum bg-warm plixi-pop-shadow-sm'
                        : 'border border-plum/15 shadow-sm hover:border-plum/40'
                    }`}
                  >
                    {model.popular && (
                      <div className="mb-1.5 inline-flex items-center justify-center gap-1 self-start rounded-full bg-sunny px-2 py-0.5 text-[10px] font-bold text-plum sm:px-2.5 sm:text-[11px]">
                        <Star className="h-3 w-3 fill-plum" />
                        <span>{badge}</span>
                      </div>
                    )}

                    <div className="overflow-hidden rounded-xl bg-warm/60">
                      <img
                        src={model.image}
                        alt={`${model.name} (${size})`}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="mt-2 px-0.5">
                      <div className="font-display text-xs font-bold text-plum sm:text-sm">
                        {model.name}
                      </div>
                      <div className="text-[11px] font-extrabold text-coral sm:text-xs">
                        {size}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
