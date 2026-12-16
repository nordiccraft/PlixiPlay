import { useState } from 'react';
import { ArrowDownRight, ShieldCheck, Star } from 'lucide-react';
import {
  CUSTOM_COLOR_PRICE,
  ENCLOSURE_COLORS,
  formatCurrency,
  HARDWARE_MODELS,
  Lang,
  ModelId,
} from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

type PreviewColorKey = 'all' | 'yellow' | 'coral' | 'blue' | 'white' | 'plum';

const COLOR_PREVIEW_IMAGES: Record<PreviewColorKey, string> = {
  all: '/images/plixiplay-15.png',
  yellow: '/images/colors/frame-yellow.png',
  coral: '/images/colors/frame-coral.png',
  blue: '/images/colors/frame-blue.png',
  white: '/images/colors/frame-white.png',
  plum: '/images/colors/frame-plum.png',
};

interface ModelsSectionProps {
  lang: Lang;
  onSelectModel: (modelId: ModelId) => void;
}

export function ModelsSection({ lang, onSelectModel }: ModelsSectionProps) {
  const t = TRANSLATIONS[lang].models;
  const [previewColor, setPreviewColor] = useState<PreviewColorKey>('all');

  const standardColors = ENCLOSURE_COLORS.filter((c) => !c.isCustom);
  const customColor = ENCLOSURE_COLORS.find((c) => c.isCustom);
  const activeColorLabel =
    previewColor === 'all'
      ? t.colorsAllLabel
      : lang === 'no'
        ? (standardColors.find((c) => c.id === previewColor)?.labelNo ?? '')
        : (standardColors.find((c) => c.id === previewColor)?.labelEn ?? '');

  return (
    <section id="models" className="bg-warm/70 py-16 sm:py-24">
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

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {HARDWARE_MODELS.map((model) => {
            const buyPrice = lang === 'no' ? model.buyPriceNok : model.buyPriceEur;
            const rentPrice = lang === 'no' ? model.rentMonthlyNok : model.rentMonthlyEur;
            const badge = lang === 'no' ? model.badgeNo : model.badgeEn;
            const idealFor = lang === 'no' ? model.idealForNo : model.idealForEn;
            const desc = lang === 'no' ? model.descriptionNo : model.descriptionEn;
            const size = lang === 'no' ? model.sizeInches : model.sizeLabel;
            const mount = lang === 'no' ? model.mountNo : model.mountEn;

            return (
              <div
                key={model.id}
                className={`group relative flex flex-col rounded-3xl border-2 bg-white p-7 transition ${
                  model.popular
                    ? 'border-plum plixi-pop-shadow'
                    : 'border-plum/15 plixi-card-shadow'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                      model.popular
                        ? 'bg-sunny text-plum'
                        : 'bg-warm text-plum/80'
                    }`}
                  >
                    {model.popular && <Star className="h-3.5 w-3.5 fill-plum" />}
                    {badge}
                  </span>
                  <span className="font-display text-2xl font-bold text-coral">
                    {size}
                  </span>
                </div>

                {/* Photorealistic Product Image */}
                <div className="relative my-5 overflow-hidden rounded-2xl border border-plum/10 bg-warm/60 shadow-sm">
                  <img
                    src={model.image}
                    alt={`${model.name} (${size})`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-plum/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                    {size} · {mount}
                  </span>
                </div>
                {model.id === 'plixiplay' && (
                  <p className="-mt-2 mb-4 text-[11px] font-medium leading-snug text-plum/65">
                    {t.frameStripesNote}
                  </p>
                )}

                <h3 className="font-display text-2xl font-bold text-plum">
                  {model.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-electric">{idealFor}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-plum/75">
                  {desc}
                </p>

                <div className="mt-5 space-y-1 rounded-2xl bg-canvas p-3 text-xs text-plum/70 ring-1 ring-plum/10">
                  <div>{model.resolution} · Android Kiosk</div>
                  <div>{model.dimensions}</div>
                </div>

                <div className="mt-6 border-t border-plum/10 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold text-plum/70">
                      {t.rentLabel}
                    </span>
                    <span className="font-display text-2xl font-bold text-plum">
                      {formatCurrency(rentPrice, lang)}
                      <span className="text-sm font-semibold text-plum/60">
                        {t.perMonth}
                      </span>
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between text-sm">
                    <span className="text-xs font-semibold text-plum/70">
                      {t.buyLabel}
                    </span>
                    <span className="font-bold text-plum">
                      {formatCurrency(buyPrice, lang)}{' '}
                      <span className="text-xs font-normal text-plum/60">
                        {t.exVat}
                      </span>
                    </span>
                  </div>
                </div>

                <a
                  href="#pricing"
                  onClick={() => onSelectModel(model.id)}
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full border-2 border-plum px-5 py-3 text-sm font-bold transition ${
                    model.popular
                      ? 'bg-sunny text-plum hover:bg-sunny-soft'
                      : 'bg-white text-plum hover:bg-warm'
                  }`}
                >
                  <span>{t.selectBtn}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Real 15.6" PlixiPlay hardware showcase */}
        <div className="mt-12 rounded-3xl border border-plum/10 bg-white p-6 sm:p-8 plixi-card-shadow">
          <div className="max-w-2xl">
            <h3 className="font-display text-xl font-bold text-plum sm:text-2xl">
              {t.realHardware.title}
            </h3>
            <p className="mt-1.5 text-sm text-plum/75">
              {t.realHardware.subtitle}
            </p>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              {
                src: '/images/plixiplay-15-menu.png',
                caption: t.realHardware.menuCaption,
              },
              {
                src: '/images/plixiplay-15-idle.png',
                caption: t.realHardware.idleCaption,
              },
            ].map((shot) => (
              <figure
                key={shot.src}
                className="group overflow-hidden rounded-2xl border border-plum/10 bg-warm/40"
              >
                <div className="overflow-hidden">
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="border-t border-plum/10 bg-white px-4 py-3 text-sm font-semibold text-plum">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Mounting options + spec summary */}
        <div className="mt-10 rounded-3xl border border-plum/10 bg-white p-6 sm:p-8 plixi-card-shadow">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="font-display text-xl font-bold text-plum">
              {t.mountsTitle}
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              {t.specsNote}
            </span>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.mounts.map((mount, idx) => {
              const isStandard = idx < 2;
              return (
                <div
                  key={mount.title}
                  className="flex flex-col justify-between rounded-2xl bg-warm/60 p-4 ring-1 ring-plum/10"
                >
                  <div>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        isStandard
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-sunny/45 text-plum'
                      }`}
                    >
                      {isStandard ? t.mountIncludedBadge : t.mountExtraBadge}
                    </span>
                    <div className="mt-2 font-display text-base font-bold text-plum">
                      {mount.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-plum/75">
                      {mount.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Enclosure & Bracket Color Preview */}
          <div className="mt-8 border-t border-plum/10 pt-6">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-plum/15 bg-warm/40 shadow-sm">
                  <img
                    src={COLOR_PREVIEW_IMAGES[previewColor]}
                    alt={`${t.colorsTitle} — ${activeColorLabel}`}
                    className="aspect-[4/3] w-full object-cover transition-opacity duration-300"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-plum/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                    {activeColorLabel}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h4 className="font-display text-lg font-bold text-plum">
                  {t.colorsTitle}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-plum/75">
                  {t.colorsNote}
                </p>
                <p className="mt-2 text-xs font-bold text-coral">
                  {t.colorsClickHint}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPreviewColor('all')}
                    className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition ${
                      previewColor === 'all'
                        ? 'border-plum bg-warm text-plum plixi-pop-shadow-sm'
                        : 'border-plum/15 bg-canvas text-plum/80 hover:border-plum/40'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-plum/25"
                      style={{
                        background:
                          'linear-gradient(135deg, #FFB703 0%, #FF5A1F 25%, #2563EB 50%, #F8FAFC 75%, #230B38 100%)',
                      }}
                    />
                    <span>{t.colorsAllLabel}</span>
                  </button>

                  {standardColors.map((c) => {
                    const key = c.id as Exclude<PreviewColorKey, 'all'>;
                    const active = previewColor === key;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setPreviewColor(key)}
                        className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition ${
                          active
                            ? 'border-plum bg-warm text-plum plixi-pop-shadow-sm'
                            : 'border-plum/15 bg-canvas text-plum/80 hover:border-plum/40'
                        }`}
                      >
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-plum/25"
                          style={{ background: c.hex }}
                        />
                        <span>{lang === 'no' ? c.labelNo : c.labelEn}</span>
                      </button>
                    );
                  })}

                  {customColor && (
                    <div className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-canvas px-3 py-1.5 text-xs font-semibold text-plum">
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-plum/25"
                        style={{ background: customColor.hex }}
                      />
                      <span>{lang === 'no' ? customColor.labelNo : customColor.labelEn}</span>
                      <span className="rounded-full bg-sunny/50 px-2 py-0.5 text-[10px] font-bold text-plum">
                        +{formatCurrency(
                          lang === 'no' ? CUSTOM_COLOR_PRICE.nok : CUSTOM_COLOR_PRICE.eur,
                          lang
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
