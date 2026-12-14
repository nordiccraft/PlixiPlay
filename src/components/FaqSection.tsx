import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Lang } from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

interface FaqSectionProps {
  lang: Lang;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const t = TRANSLATIONS[lang].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-warm/50 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold tracking-widest text-coral uppercase">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-plum sm:text-4xl">
            {t.title}
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {t.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-plum/10 bg-white plixi-card-shadow"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold text-plum sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-plum transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-plum/10 px-6 py-4 text-sm leading-relaxed text-plum/80">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
