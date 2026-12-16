import { useEffect, useState } from 'react';
import { Lang, ModelId } from './data/pricing';
import { TRANSLATIONS } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Industries } from './components/Industries';
import { ModelsSection } from './components/ModelsSection';
import { GamesSection } from './components/GamesSection';
import { BrandingShowcase } from './components/BrandingShowcase';
import { CalculatorState, PricingCalculator } from './components/PricingCalculator';
import { TrustFeatures } from './components/TrustFeatures';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'no';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'en' || queryLang === 'no') return queryLang;
  const saved = window.localStorage.getItem('plixiplay_lang');
  if (saved === 'en' || saved === 'no') return saved;
  return 'no';
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [calcState, setCalcState] = useState<CalculatorState>({
    mode: 'rent',
    modelId: 'plixiplay',
    enclosureColor: 'coral',
    mountType: 'wall',
    quantity: 1,
    gamePack: 16,
    plixiCare: true,
    plixiInsights: false,
    menuBranding: false,
    brandedGamesCount: 0,
  });
  const [prefilledSummary, setPrefilledSummary] = useState('');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].metaTitle;
    window.localStorage.setItem('plixiplay_lang', lang);
  }, [lang]);

  const handleSelectModel = (modelId: ModelId) => {
    setCalcState((prev) => ({ ...prev, modelId }));
  };

  return (
    <div className="min-h-screen bg-canvas text-plum">
      <Navbar lang={lang} onChangeLang={setLang} />
      <main>
        <Hero lang={lang} />
        <Industries lang={lang} />
        <ModelsSection lang={lang} onSelectModel={handleSelectModel} />
        <GamesSection lang={lang} />
        <BrandingShowcase lang={lang} />
        <PricingCalculator
          lang={lang}
          state={calcState}
          onChange={setCalcState}
          onSubmitConfig={setPrefilledSummary}
        />
        <TrustFeatures lang={lang} />
        <FaqSection lang={lang} />
        <ContactSection lang={lang} prefilledSummary={prefilledSummary} />
      </main>
      <Footer lang={lang} onChangeLang={setLang} />
    </div>
  );
}

export default App;
