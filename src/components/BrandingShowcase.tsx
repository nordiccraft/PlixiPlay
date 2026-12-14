import { useState } from 'react';
import { Palette, Sparkles } from 'lucide-react';
import { Lang } from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

interface BrandingShowcaseProps {
  lang: Lang;
}

export function BrandingShowcase({ lang }: BrandingShowcaseProps) {
  const t = TRANSLATIONS[lang].branding;
  const [selectedId, setSelectedId] = useState(t.presets[1].id);
  const preset = t.presets.find((p) => p.id === selectedId) ?? t.presets[0];

  return (
    <section id="branding" className="bg-plum py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-extrabold tracking-widest text-sunny uppercase">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-white/80">{t.subtitle}</p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <div className="flex items-center gap-2 text-sunny">
                  <Palette className="h-5 w-5" />
                  <span className="font-display text-lg font-bold text-white">
                    {t.tier1Title}
                  </span>
                </div>
                <div className="mt-2 text-sm font-extrabold text-sunny">
                  {t.tier1Price}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  {t.tier1Desc}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <div className="flex items-center gap-2 text-sunny">
                  <Sparkles className="h-5 w-5" />
                  <span className="font-display text-lg font-bold text-white">
                    {t.tier2Title}
                  </span>
                </div>
                <div className="mt-2 text-sm font-extrabold text-sunny">
                  {t.tier2Price}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  {t.tier2Desc}
                </p>
              </div>
            </div>

            <a
              href="#pricing"
              className="mt-8 inline-flex items-center rounded-full border-2 border-plum bg-sunny px-6 py-3 text-sm font-bold text-plum transition hover:bg-sunny-soft"
            >
              {t.cta}
            </a>
          </div>

          {/* Live Branded Kiosk Preview */}
          <div className="lg:col-span-6">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-white/70">
                {t.presetLabel}
              </span>
              {t.presets.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    preset.id === item.id
                      ? 'bg-sunny text-plum'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="rounded-[28px] border-4 border-white/20 bg-black/40 p-4 shadow-2xl">
              <div
                className="rounded-2xl p-5 transition-colors duration-300"
                style={{ backgroundColor: preset.bg }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-xl font-display text-base font-bold text-white shadow-sm"
                      style={{ backgroundColor: preset.accent }}
                    >
                      {preset.brandTitle.charAt(0)}
                    </div>
                    <div>
                      <div className="font-display text-base font-bold text-plum">
                        {preset.brandTitle}
                      </div>
                      <div className="text-[11px] font-semibold text-plum/70">
                        {preset.gameBanner}
                      </div>
                    </div>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                    style={{ backgroundColor: preset.accent }}
                  >
                    {preset.badge}
                  </span>
                </div>

                <div className="mt-4 rounded-xl bg-white/90 p-3 text-xs font-semibold text-plum shadow-xs">
                  {preset.idleText}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {['🦁', '🎨', '🚀'].map((emoji, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center rounded-2xl bg-white p-3 text-plum shadow-sm"
                      style={{
                        borderBottom: `4px solid ${preset.accent}`,
                      }}
                    >
                      <span className="text-2xl">{emoji}</span>
                      <span
                        className="mt-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                        style={{ backgroundColor: preset.accent }}
                      >
                        {preset.brandTitle.split(' ')[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
