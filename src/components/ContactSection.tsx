import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { Lang } from '../data/pricing';
import { TRANSLATIONS } from '../i18n/translations';

interface ContactSectionProps {
  lang: Lang;
  prefilledSummary: string;
}

const CONTACT_EMAIL = 'hello@plixiplay.com';

// Optional: Add your Formspree or Web3Forms endpoint here to submit directly without opening email client:
// const FORM_ENDPOINT = 'https://formspree.io/f/your-form-id';

export function ContactSection({ lang, prefilledSummary }: ContactSectionProps) {
  const t = TRANSLATIONS[lang].contact;
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [summary, setSummary] = useState(prefilledSummary);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSummary) {
      setSummary(prefilledSummary);
      setSubmitted(false);
    }
  }, [prefilledSummary]);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `PlixiPlay ${lang === 'no' ? 'Forespørsel' : 'Quote Request'}${
        company ? ` — ${company}` : ''
      }`
    );
    const body = encodeURIComponent(
      [
        `${t.companyLabel}: ${company}`,
        `${t.nameLabel}: ${name}`,
        `${t.emailLabel}: ${email}`,
        `${t.phoneLabel}: ${phone}`,
        '',
        `--- ${t.summaryLabel} ---`,
        summary || '-',
        '',
        `--- ${t.messageLabel} ---`,
        message || '-',
      ].join('\n')
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // To wire up Formspree/Web3Forms later, fetch(FORM_ENDPOINT, { method: 'POST', ... }) here.
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border-2 border-plum bg-white p-7 plixi-pop-shadow sm:p-10">
          <div className="text-center">
            <p className="text-xs font-extrabold tracking-widest text-coral uppercase">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-plum sm:text-4xl">
              {t.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-plum/75 sm:text-base">
              {t.subtitle}
            </p>
          </div>

          {submitted ? (
            <div className="mt-8 rounded-3xl bg-warm p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h3 className="mt-4 font-display text-2xl font-bold text-plum">
                {t.successTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm text-plum/75">
                {t.successDesc}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-plum bg-sunny px-6 py-3 text-sm font-bold text-plum hover:bg-sunny-soft"
                >
                  <Mail className="h-4 w-4" />
                  <span>{t.mailtoFallback}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-plum/25 bg-white px-5 py-3 text-sm font-bold text-plum hover:bg-canvas"
                >
                  {t.sendAnother}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-plum">
                    {t.companyLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-plum/20 bg-canvas px-4 py-2.5 text-sm text-plum focus:border-plum focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-plum">
                    {t.nameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-plum/20 bg-canvas px-4 py-2.5 text-sm text-plum focus:border-plum focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-plum">
                    {t.emailLabel} *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-plum/20 bg-canvas px-4 py-2.5 text-sm text-plum focus:border-plum focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-plum">
                    {t.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-plum/20 bg-canvas px-4 py-2.5 text-sm text-plum focus:border-plum focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-plum">
                  {t.summaryLabel}
                </label>
                <textarea
                  rows={4}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-plum/20 bg-warm/60 px-4 py-2.5 font-mono text-xs text-plum focus:border-plum focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-plum">
                  {t.messageLabel}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-plum/20 bg-canvas px-4 py-2.5 text-sm text-plum focus:border-plum focus:outline-none"
                />
              </div>

              <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-plum bg-sunny px-7 py-3.5 text-sm font-bold text-plum plixi-pop-shadow-sm transition hover:-translate-y-0.5 hover:bg-sunny-soft sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.submitBtn}</span>
                </button>

                <div className="text-center text-xs text-plum/70 sm:text-right">
                  {t.directEmailLabel}{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-bold text-plum underline decoration-sunny decoration-2 underline-offset-2"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
