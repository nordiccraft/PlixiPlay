import { Check, Minus, Plus, Sparkles } from 'lucide-react';
import {
  BillingMode,
  CUSTOM_COLOR_PRICE,
  ENCLOSURE_COLORS,
  EnclosureColorId,
  formatCurrency,
  GAME_PACKS,
  GamePackSize,
  HARDWARE_MODELS,
  Lang,
  MENU_BRANDING_PRICE,
  ModelId,
  MOUNT_OPTIONS,
  MountTypeId,
  PLIXI_INSIGHTS_MONTHLY,
  PLIXICARE_MONTHLY,
} from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

export interface CalculatorState {
  mode: BillingMode;
  modelId: ModelId;
  enclosureColor: EnclosureColorId;
  mountType: MountTypeId;
  quantity: number;
  gamePack: GamePackSize;
  plixiCare: boolean;
  plixiInsights: boolean;
  menuBranding: boolean;
  brandedGamesCount: number;
}

interface PricingCalculatorProps {
  lang: Lang;
  state: CalculatorState;
  onChange: (next: CalculatorState) => void;
  onSubmitConfig: (summary: string) => void;
}

export function PricingCalculator({
  lang,
  state,
  onChange,
  onSubmitConfig,
}: PricingCalculatorProps) {
  const t = TRANSLATIONS[lang].calculator;

  const model = HARDWARE_MODELS.find((m) => m.id === state.modelId) ?? HARDWARE_MODELS[1];
  const colorOption =
    ENCLOSURE_COLORS.find((c) => c.id === state.enclosureColor) ?? ENCLOSURE_COLORS[1];
  const mountOption =
    MOUNT_OPTIONS.find((m) => m.id === state.mountType) ?? MOUNT_OPTIONS[0];
  const pack = GAME_PACKS.find((p) => p.count === state.gamePack) ?? GAME_PACKS[0];

  const hardwareUnitOneTime =
    state.mode === 'buy'
      ? lang === 'no'
        ? model.buyPriceNok
        : model.buyPriceEur
      : 0;
  const hardwareUnitMonthly =
    state.mode === 'rent'
      ? lang === 'no'
        ? model.rentMonthlyNok
        : model.rentMonthlyEur
      : 0;

  const packUnitOneTime =
    state.mode === 'buy'
      ? lang === 'no'
        ? pack.buyAddNok
        : pack.buyAddEur
      : 0;
  const packUnitMonthly =
    state.mode === 'rent'
      ? lang === 'no'
        ? pack.rentAddMonthlyNok
        : pack.rentAddMonthlyEur
      : 0;

  const careUnitMonthly =
    state.mode === 'buy' && state.plixiCare
      ? lang === 'no'
        ? PLIXICARE_MONTHLY.nok
        : PLIXICARE_MONTHLY.eur
      : 0;

  const insightsUnitMonthly = state.plixiInsights
    ? lang === 'no'
      ? PLIXI_INSIGHTS_MONTHLY.nok
      : PLIXI_INSIGHTS_MONTHLY.eur
    : 0;

  const menuBrandingCost = state.menuBranding
    ? lang === 'no'
      ? MENU_BRANDING_PRICE.nok
      : MENU_BRANDING_PRICE.eur
    : 0;

  const totalBrandingOneTime = menuBrandingCost;
  const customColorUnitOneTime = colorOption.isCustom
    ? lang === 'no'
      ? CUSTOM_COLOR_PRICE.nok
      : CUSTOM_COLOR_PRICE.eur
    : 0;

  const totalOneTime =
    (hardwareUnitOneTime + packUnitOneTime + customColorUnitOneTime) * state.quantity +
    totalBrandingOneTime;
  const totalMonthly =
    (hardwareUnitMonthly + packUnitMonthly + careUnitMonthly + insightsUnitMonthly) *
    state.quantity;

  const summaryBrandingText = (() => {
    if (state.menuBranding && state.brandedGamesCount > 0) {
      return `${formatCurrency(menuBrandingCost, lang)} + ${state.brandedGamesCount} ${t.gamesCountUnit} (${t.onRequest})`;
    }
    if (state.menuBranding) {
      return formatCurrency(menuBrandingCost, lang);
    }
    if (state.brandedGamesCount > 0) {
      return `${state.brandedGamesCount} ${t.gamesCountUnit} (${t.onRequest})`;
    }
    return t.none;
  })();

  const hasCustomQuoteItem = state.brandedGamesCount > 0 || !mountOption.included;

  const oneTimeSummaryText = (() => {
    if (totalOneTime > 0 && hasCustomQuoteItem) {
      return `${formatCurrency(totalOneTime, lang)} + ${t.onRequest}`;
    }
    if (totalOneTime > 0) {
      return formatCurrency(totalOneTime, lang);
    }
    if (hasCustomQuoteItem) {
      return t.onRequest;
    }
    return '';
  })();

  const handleRequestQuote = () => {
    const modeText = state.mode === 'rent' ? t.modeRent : t.modeBuy;
    const size = lang === 'no' ? model.sizeInches : model.sizeLabel;
    const colorLabel = lang === 'no' ? colorOption.labelNo : colorOption.labelEn;
    const mountLabel = lang === 'no' ? mountOption.labelNo : mountOption.labelEn;
    const packLabel = lang === 'no' ? pack.labelNo : pack.labelEn;
    const careText =
      state.mode === 'rent'
        ? t.included
        : state.plixiCare
          ? `${formatCurrency(PLIXICARE_MONTHLY[lang === 'no' ? 'nok' : 'eur'], lang)}/${lang === 'no' ? 'mnd' : 'mo'} (${state.quantity}x)`
          : t.none;

    const insightsText = state.plixiInsights
      ? `${formatCurrency(PLIXI_INSIGHTS_MONTHLY[lang === 'no' ? 'nok' : 'eur'], lang)}/${lang === 'no' ? 'mnd' : 'mo'} (${state.quantity}x)`
      : t.none;

    const brandingParts: string[] = [];
    if (state.menuBranding) brandingParts.push(t.menuBrandingTitle);
    if (state.brandedGamesCount > 0) {
      brandingParts.push(`${state.brandedGamesCount} ${t.gamesCountUnit} (${t.onRequest})`);
    }

    const lines = [
      `${modeText}`,
      `${t.summaryModel}: ${state.quantity} × ${model.name} (${size})`,
      `${t.summaryColor}: ${colorLabel}${
        colorOption.isCustom
          ? ` (+${formatCurrency(customColorUnitOneTime, lang)}/${lang === 'no' ? 'skjerm' : 'unit'})`
          : ''
      }`,
      `${t.summaryMount}: ${mountLabel}${mountOption.included ? '' : ` (${t.onRequest})`}`,
      `${t.summaryGames}: ${packLabel}`,
      `${t.summaryCare}: ${careText}`,
      `${t.summaryInsights}: ${insightsText}`,
      `${t.summaryBranding}: ${brandingParts.length > 0 ? brandingParts.join(' + ') : t.none}`,
      ...(oneTimeSummaryText ? [`${t.oneTimeLabel}: ${oneTimeSummaryText}`] : []),
      ...(totalMonthly > 0 ? [`${t.monthlyLabel}: ${formatCurrency(totalMonthly, lang)}`] : []),
    ];
    onSubmitConfig(lines.join('\n'));
  };

  return (
    <section id="pricing" className="bg-warm/60 py-16 sm:py-24">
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

        {/* Billing mode toggle */}
        <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onChange({ ...state, mode: 'rent' })}
            className={`rounded-2xl border-2 p-4 text-left transition ${
              state.mode === 'rent'
                ? 'border-plum bg-white plixi-pop-shadow-sm'
                : 'border-plum/15 bg-white/60 hover:border-plum/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold text-plum">
                {t.modeRent}
              </span>
              {state.mode === 'rent' && (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sunny text-plum">
                  <Check className="h-4 w-4 stroke-[3]" />
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-plum/70">{t.modeRentSub}</p>
          </button>

          <button
            type="button"
            onClick={() => onChange({ ...state, mode: 'buy' })}
            className={`rounded-2xl border-2 p-4 text-left transition ${
              state.mode === 'buy'
                ? 'border-plum bg-white plixi-pop-shadow-sm'
                : 'border-plum/15 bg-white/60 hover:border-plum/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold text-plum">
                {t.modeBuy}
              </span>
              {state.mode === 'buy' && (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sunny text-plum">
                  <Check className="h-4 w-4 stroke-[3]" />
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-plum/70">{t.modeBuySub}</p>
          </button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Hardware & Quantity */}
            <div className="rounded-3xl border border-plum/10 bg-white p-6 plixi-card-shadow">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-plum">
                  {t.stepModel}
                </h3>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-plum/70">
                    {t.quantityLabel}:
                  </span>
                  <div className="inline-flex items-center rounded-full border border-plum/20 bg-warm p-1">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...state,
                          quantity: Math.max(1, state.quantity - 1),
                        })
                      }
                      className="rounded-full p-1.5 text-plum hover:bg-white"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-plum">
                      {state.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...state,
                          quantity: Math.min(20, state.quantity + 1),
                        })
                      }
                      className="rounded-full p-1.5 text-plum hover:bg-white"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {HARDWARE_MODELS.map((m) => {
                  const selected = state.modelId === m.id;
                  const unitPrice =
                    state.mode === 'rent'
                      ? lang === 'no'
                        ? m.rentMonthlyNok
                        : m.rentMonthlyEur
                      : lang === 'no'
                        ? m.buyPriceNok
                        : m.buyPriceEur;

                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onChange({ ...state, modelId: m.id })}
                      className={`flex flex-col rounded-2xl border-2 p-4 text-left transition ${
                        selected
                          ? 'border-plum bg-warm'
                          : 'border-plum/10 bg-canvas hover:border-plum/30'
                      }`}
                    >
                      <span className="text-xs font-extrabold text-coral">
                        {lang === 'no' ? m.sizeInches : m.sizeLabel}
                      </span>
                      <span className="mt-0.5 font-display text-base font-bold text-plum">
                        {m.name}
                      </span>
                      <span className="mt-2 text-sm font-bold text-plum">
                        {formatCurrency(unitPrice, lang)}
                        {state.mode === 'rent' && (
                          <span className="text-xs font-normal text-plum/60">
                            /{lang === 'no' ? 'mnd' : 'mo'}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Enclosure / Bracket Color Selector */}
              <div className="mt-5 border-t border-plum/10 pt-4">
                <div className="text-xs font-bold text-plum">{t.colorLabel}</div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {ENCLOSURE_COLORS.map((c) => {
                    const selected = state.enclosureColor === c.id;
                    const customCost = lang === 'no' ? CUSTOM_COLOR_PRICE.nok : CUSTOM_COLOR_PRICE.eur;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onChange({ ...state, enclosureColor: c.id })}
                        className={`inline-flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition ${
                          selected
                            ? 'border-plum bg-warm text-plum'
                            : 'border-plum/15 bg-canvas text-plum/80 hover:border-plum/40'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-plum/25"
                          style={{ background: c.hex }}
                        />
                        <span>{lang === 'no' ? c.labelNo : c.labelEn}</span>
                        {c.isCustom && (
                          <span className="text-coral">
                            +{formatCurrency(customCost, lang)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mounting Option Selector */}
              <div className="mt-5 border-t border-plum/10 pt-4">
                <div className="text-xs font-bold text-plum">{t.mountLabel}</div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {MOUNT_OPTIONS.map((m) => {
                    const selected = state.mountType === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onChange({ ...state, mountType: m.id })}
                        className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition ${
                          selected
                            ? 'border-plum bg-warm text-plum'
                            : 'border-plum/15 bg-canvas text-plum/80 hover:border-plum/40'
                        }`}
                      >
                        <span>{lang === 'no' ? m.labelNo : m.labelEn}</span>
                        <span
                          className={
                            m.included ? 'text-emerald-700' : 'text-coral'
                          }
                        >
                          {m.included ? `· ${t.mountStandardTag}` : `+ ${t.onRequest}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 2: Game Pack */}
            <div className="rounded-3xl border border-plum/10 bg-white p-6 plixi-card-shadow">
              <h3 className="font-display text-lg font-bold text-plum">
                {t.stepGames}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {GAME_PACKS.map((p) => {
                  const selected = state.gamePack === p.count;
                  const delta =
                    state.mode === 'rent'
                      ? lang === 'no'
                        ? p.rentAddMonthlyNok
                        : p.rentAddMonthlyEur
                      : lang === 'no'
                        ? p.buyAddNok
                        : p.buyAddEur;

                  return (
                    <button
                      key={p.count}
                      type="button"
                      onClick={() => onChange({ ...state, gamePack: p.count })}
                      className={`flex flex-col rounded-2xl border-2 p-4 text-left transition ${
                        selected
                          ? 'border-plum bg-warm'
                          : 'border-plum/10 bg-canvas hover:border-plum/30'
                      }`}
                    >
                      <span className="font-display text-base font-bold text-plum">
                        {lang === 'no' ? p.labelNo : p.labelEn}
                      </span>
                      <span className="mt-1 text-xs text-plum/65">
                        {lang === 'no' ? p.subNo : p.subEn}
                      </span>
                      <span className="mt-2 text-sm font-bold text-coral">
                        {delta === 0
                          ? t.included
                          : `+${formatCurrency(delta, lang)}${
                              state.mode === 'rent'
                                ? `/${lang === 'no' ? 'mnd' : 'mo'}`
                                : ''
                            }`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Enclosure / Bracket Color Selector */}
              <div className="mt-5 border-t border-plum/10 pt-4">
                <div className="text-xs font-bold text-plum">{t.colorLabel}</div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {ENCLOSURE_COLORS.map((c) => {
                    const selected = state.enclosureColor === c.id;
                    const customCost = lang === 'no' ? CUSTOM_COLOR_PRICE.nok : CUSTOM_COLOR_PRICE.eur;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onChange({ ...state, enclosureColor: c.id })}
                        className={`inline-flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition ${
                          selected
                            ? 'border-plum bg-warm text-plum'
                            : 'border-plum/15 bg-canvas text-plum/80 hover:border-plum/40'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-plum/25"
                          style={{ background: c.hex }}
                        />
                        <span>{lang === 'no' ? c.labelNo : c.labelEn}</span>
                        {c.isCustom && (
                          <span className="text-coral">
                            +{formatCurrency(customCost, lang)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mounting Option Selector */}
              <div className="mt-5 border-t border-plum/10 pt-4">
                <div className="text-xs font-bold text-plum">{t.mountLabel}</div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {MOUNT_OPTIONS.map((m) => {
                    const selected = state.mountType === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onChange({ ...state, mountType: m.id })}
                        className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition ${
                          selected
                            ? 'border-plum bg-warm text-plum'
                            : 'border-plum/15 bg-canvas text-plum/80 hover:border-plum/40'
                        }`}
                      >
                        <span>{lang === 'no' ? m.labelNo : m.labelEn}</span>
                        <span
                          className={
                            m.included ? 'text-emerald-700' : 'text-coral'
                          }
                        >
                          {m.included ? `· ${t.mountStandardTag}` : `+ ${t.onRequest}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 3: PlixiCare */}
            <div className="rounded-3xl border border-plum/10 bg-white p-6 plixi-card-shadow">
              <h3 className="font-display text-lg font-bold text-plum">
                {t.stepCare}
              </h3>

              {state.mode === 'rent' ? (
                <div className="mt-3 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-emerald-950">
                      {t.careIncludedTitle}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-900/80">
                      {t.careIncludedDesc}
                    </p>
                  </div>
                </div>
              ) : (
                <label className="mt-3 flex cursor-pointer items-start justify-between gap-4 rounded-2xl border-2 border-plum/15 bg-canvas p-4 transition hover:border-plum/40">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={state.plixiCare}
                      onChange={(e) =>
                        onChange({ ...state, plixiCare: e.target.checked })
                      }
                      className="mt-1 h-5 w-5 accent-plum"
                    />
                    <div>
                      <div className="text-sm font-bold text-plum">
                        {t.careBuyTitle}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-plum/70">
                        {t.careBuyDesc}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-plum">
                    +
                    {formatCurrency(
                      lang === 'no' ? PLIXICARE_MONTHLY.nok : PLIXICARE_MONTHLY.eur,
                      lang
                    )}
                    /{lang === 'no' ? 'mnd' : 'mo'}
                  </span>
                </label>
              )}

              <label className="mt-3 flex cursor-pointer items-start justify-between gap-4 rounded-2xl border-2 border-plum/15 bg-canvas p-4 transition hover:border-plum/40">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={state.plixiInsights}
                    onChange={(e) =>
                      onChange({ ...state, plixiInsights: e.target.checked })
                    }
                    className="mt-1 h-5 w-5 accent-plum"
                  />
                  <div>
                    <div className="text-sm font-bold text-plum">
                      {t.insightsTitle}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-plum/70">
                      {t.insightsDesc}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-bold text-plum">
                  +
                  {formatCurrency(
                    lang === 'no' ? PLIXI_INSIGHTS_MONTHLY.nok : PLIXI_INSIGHTS_MONTHLY.eur,
                    lang
                  )}
                  /{lang === 'no' ? 'mnd' : 'mo'}
                </span>
              </label>
            </div>

            {/* Step 4: Custom Branding */}
            <div className="rounded-3xl border border-plum/10 bg-white p-6 plixi-card-shadow">
              <h3 className="font-display text-lg font-bold text-plum">
                {t.stepBranding}
              </h3>

              <label className="mt-4 flex cursor-pointer items-start justify-between gap-4 rounded-2xl border-2 border-plum/15 bg-canvas p-4 transition hover:border-plum/40">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={state.menuBranding}
                    onChange={(e) =>
                      onChange({ ...state, menuBranding: e.target.checked })
                    }
                    className="mt-1 h-5 w-5 accent-plum"
                  />
                  <div>
                    <div className="text-sm font-bold text-plum">
                      {t.menuBrandingTitle}
                    </div>
                    <p className="mt-1 text-xs text-plum/70">
                      {t.menuBrandingDesc}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-bold text-plum">
                  +
                  {formatCurrency(
                    lang === 'no' ? MENU_BRANDING_PRICE.nok : MENU_BRANDING_PRICE.eur,
                    lang
                  )}
                </span>
              </label>

              <div className="mt-4 rounded-2xl border border-plum/15 bg-canvas p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-plum">
                      {t.gameBrandingTitle}
                    </div>
                    <p className="text-xs text-plum/70">{t.gameBrandingDesc}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-bold text-plum ring-1 ring-plum/15">
                    <span>
                      {state.brandedGamesCount} {t.gamesCountUnit}
                    </span>
                  </div>
                </div>

                <input
                  type="range"
                  min={0}
                  max={24}
                  step={1}
                  value={state.brandedGamesCount}
                  onChange={(e) =>
                    onChange({
                      ...state,
                      brandedGamesCount: Number(e.target.value),
                    })
                  }
                  className="mt-4 w-full accent-coral"
                />

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex gap-1.5">
                    {[0, 5, 10, 24].map((presetCount) => (
                      <button
                        key={presetCount}
                        type="button"
                        onClick={() =>
                          onChange({ ...state, brandedGamesCount: presetCount })
                        }
                        className={`rounded-full px-2.5 py-0.5 font-bold transition ${
                          state.brandedGamesCount === presetCount
                            ? 'bg-plum text-white'
                            : 'bg-white text-plum/70 ring-1 ring-plum/15 hover:text-plum'
                        }`}
                      >
                        {presetCount}
                      </button>
                    ))}
                  </div>
                  {state.brandedGamesCount > 0 && (
                    <span className="font-bold text-coral">
                      {t.brandedGamesQuoteNote}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Summary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border-2 border-plum bg-white p-7 plixi-pop-shadow">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold text-plum">
                  {t.summaryTitle}
                </h3>
                <Sparkles className="h-5 w-5 text-coral" />
              </div>

              <dl className="mt-6 space-y-3 border-b border-plum/10 pb-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-plum/70">{t.summaryModel}</dt>
                  <dd className="text-right font-bold text-plum">
                    {state.quantity} × {model.name} (
                    {lang === 'no' ? model.sizeInches : model.sizeLabel})
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-plum/70">{t.summaryColor}</dt>
                  <dd className="text-right font-bold text-plum">
                    {lang === 'no' ? colorOption.labelNo : colorOption.labelEn}
                    {colorOption.isCustom &&
                      ` (+${formatCurrency(customColorUnitOneTime * state.quantity, lang)})`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-plum/70">{t.summaryMount}</dt>
                  <dd className="text-right font-bold text-plum">
                    {lang === 'no' ? mountOption.labelNo : mountOption.labelEn}
                    {!mountOption.included && ` (${t.onRequest})`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-plum/70">{t.summaryGames}</dt>
                  <dd className="text-right font-bold text-plum">
                    {lang === 'no' ? pack.labelNo : pack.labelEn}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-plum/70">{t.summaryCare}</dt>
                  <dd className="text-right font-bold text-plum">
                    {state.mode === 'rent'
                      ? t.included
                      : state.plixiCare
                        ? `${formatCurrency(
                            (lang === 'no'
                              ? PLIXICARE_MONTHLY.nok
                              : PLIXICARE_MONTHLY.eur) * state.quantity,
                            lang
                          )}/${lang === 'no' ? 'mnd' : 'mo'}`
                        : t.none}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-plum/70">{t.summaryInsights}</dt>
                  <dd className="text-right font-bold text-plum">
                    {state.plixiInsights
                      ? `${formatCurrency(
                          (lang === 'no'
                            ? PLIXI_INSIGHTS_MONTHLY.nok
                            : PLIXI_INSIGHTS_MONTHLY.eur) * state.quantity,
                          lang
                        )}/${lang === 'no' ? 'mnd' : 'mo'}`
                      : t.none}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-plum/70">{t.summaryBranding}</dt>
                  <dd className="text-right font-bold text-plum">
                    {summaryBrandingText}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-3">
                {totalMonthly > 0 && (
                  <div className="flex items-baseline justify-between rounded-2xl bg-warm p-4">
                    <div>
                      <div className="text-xs font-bold text-plum/70 uppercase">
                        {t.monthlyLabel}
                      </div>
                      {state.mode === 'rent' && (
                        <div className="text-[11px] text-plum/60">
                          {t.bindingNote}
                        </div>
                      )}
                    </div>
                    <div className="font-display text-3xl font-bold text-plum">
                      {formatCurrency(totalMonthly, lang)}
                      <span className="text-sm font-semibold text-plum/60">
                        /{lang === 'no' ? 'mnd' : 'mo'}
                      </span>
                    </div>
                  </div>
                )}

                {oneTimeSummaryText && (
                  <div className="flex items-baseline justify-between gap-3 rounded-2xl bg-canvas p-4 ring-1 ring-plum/10">
                    <div className="text-xs font-bold text-plum/70 uppercase">
                      {t.oneTimeLabel}
                    </div>
                    <div className="text-right font-display text-xl font-bold text-plum sm:text-2xl">
                      {oneTimeSummaryText}
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-4 text-xs font-medium text-plum/65">
                {t.exVatNote}
              </p>
              <p className="mt-1 text-xs font-semibold text-electric">
                {t.negotiationNote}
              </p>

              <a
                href="#contact"
                onClick={handleRequestQuote}
                className="mt-6 block w-full rounded-full border-2 border-plum bg-sunny px-6 py-3.5 text-center text-sm font-bold text-plum plixi-pop-shadow-sm transition hover:-translate-y-0.5 hover:bg-sunny-soft"
              >
                {t.ctaSend}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
