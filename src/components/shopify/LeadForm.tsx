'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { shopify, type ServiceId } from '@/content/shopify';
import { config } from '@/content/shopify-config';
import { getFirstTouch, track } from '@/lib/analytics';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type Errors = Partial<Record<'service' | 'budget' | 'storeUrl' | 'name' | 'email' | 'consent', string>>;

const f = shopify.form;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i;

const input =
  'w-full bg-[#0B0B0C] border rounded-xl text-[#F5F5F3] placeholder:text-[#8E8E93] px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#A6FF4D] transition-colors';

function Chip({ name, value, checked, onChange, children }: { name: string; value: string; checked: boolean; onChange: () => void; children: string }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="inline-flex items-center text-sm rounded-full border border-[#2A2A2E] px-4 py-2.5 text-[#9A9A9E] transition-colors hover:border-[#6E6E73] peer-checked:border-[#A6FF4D] peer-checked:bg-[#A6FF4D]/10 peer-checked:text-[#F5F5F3] peer-focus-visible:ring-2 peer-focus-visible:ring-[#A6FF4D]">
        {children}
      </span>
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-[#FF8A80]" role="alert">
      {message}
    </p>
  );
}

export default function LeadForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [service, setService] = useState<ServiceId | ''>('');
  const [budget, setBudget] = useState('');
  const [storeUrl, setStoreUrl] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Los botones de servicio de la página (data-service) preseleccionan el servicio.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-service]');
      const id = el?.dataset.service as ServiceId | undefined;
      if (id && f.services.some((s) => s.id === id)) {
        setService(id);
        setStep(1);
      }
    };
    document.addEventListener('click', onClick);

    // Llegada desde una página de servicio: /shopify/?servicio=creacion#contacto
    const fromUrl = new URLSearchParams(window.location.search).get('servicio') as ServiceId | null;
    if (fromUrl && f.services.some((s) => s.id === fromUrl)) setService(fromUrl);

    return () => document.removeEventListener('click', onClick);
  }, []);

  const markStart = () => {
    if (started.current) return;
    started.current = true;
    track('form_start', { form: 'valoracion' });
  };

  const goToStep2 = () => {
    const next: Errors = {};
    if (!service) next.service = f.errors.service;
    if (!budget) next.budget = f.errors.budget;
    if (storeUrl.trim() && !URL_RE.test(storeUrl.trim())) next.storeUrl = f.errors.storeUrl;
    setErrors(next);
    if (Object.keys(next).length) return;
    setStep(2);
    track('form_step', { form: 'valoracion', step: 2 });
    requestAnimationFrame(() => document.getElementById('lead-name')?.focus());
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) {
      goToStep2();
      return;
    }
    const next: Errors = {};
    if (!name.trim()) next.name = f.errors.name;
    if (!EMAIL_RE.test(email.trim())) next.email = f.errors.email;
    if (!consent) next.consent = f.errors.consent;
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('submitting');
    const serviceLabel = f.services.find((s) => s.id === service)?.label ?? service;
    const data = new FormData();
    data.set('origen', f.origin);
    data.set('servicio', serviceLabel);
    data.set('inversion_prevista', budget);
    data.set('tienda', storeUrl.trim());
    data.set('name', name.trim());
    data.set('email', email.trim());
    data.set('message', message.trim());
    data.set('consentimiento_privacidad', 'sí');
    data.set('_subject', `Nueva solicitud Shopify: ${serviceLabel} (${budget})`);
    Object.entries(getFirstTouch()).forEach(([k, v]) => data.set(k, v));

    try {
      const res = await fetch(`https://formspree.io/f/${config.contact.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      track('form_submit_success', { form: 'valoracion', service: serviceLabel, budget });
      track('valoracion_request', { service: serviceLabel, budget });
      requestAnimationFrame(() => headingRef.current?.focus());
    } catch {
      setStatus('error');
      track('form_submit_error', { form: 'valoracion' });
    }
  }

  if (status === 'success') {
    return (
      <div className="py-10 text-center" role="status">
        <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-[#A6FF4D] text-[#0B0B0C] flex items-center justify-center">
          <svg viewBox="0 0 16 16" className="w-6 h-6" fill="none" aria-hidden="true">
            <path d="M3 8.5 6.2 12 13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-bold text-[#F5F5F3] mb-3 focus:outline-none">
          {f.success.title}
        </h3>
        <p className="text-[#9A9A9E] max-w-sm mx-auto leading-relaxed">{f.success.text}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} onFocus={markStart} aria-describedby="lead-progress">
      <div id="lead-progress" className="flex items-center gap-3 mb-7 text-xs tracking-[0.14em] uppercase">
        {f.stepLabels.map((label, i) => {
          const current = step === i + 1;
          const done = step > i + 1;
          return (
            <span key={label} className="flex items-center gap-3">
              {i > 0 ? <span aria-hidden="true" className="w-6 h-px bg-[#2A2A2E]" /> : null}
              <span className={current ? 'text-[#F5F5F3]' : done ? 'text-[#A6FF4D]' : 'text-[#8E8E93]'} aria-current={current ? 'step' : undefined}>
                {i + 1}. {label}
              </span>
            </span>
          );
        })}
      </div>

      {step === 1 ? (
        <div className="space-y-7">
          <fieldset aria-describedby={errors.service ? 'err-service' : undefined}>
            <legend className="text-sm font-medium text-[#F5F5F3] mb-3">{f.labels.service}</legend>
            <div className="flex flex-wrap gap-2">
              {f.services.map((s) => (
                <Chip key={s.id} name="servicio" value={s.id} checked={service === s.id} onChange={() => setService(s.id)}>
                  {s.label}
                </Chip>
              ))}
            </div>
            <FieldError id="err-service" message={errors.service} />
          </fieldset>

          <div>
            <label htmlFor="lead-url" className="block text-sm font-medium text-[#F5F5F3] mb-2">
              {f.labels.storeUrl}
            </label>
            <input
              id="lead-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              value={storeUrl}
              onChange={(e) => setStoreUrl(e.target.value)}
              placeholder={f.labels.storeUrlPlaceholder}
              aria-invalid={Boolean(errors.storeUrl)}
              aria-describedby={errors.storeUrl ? 'err-url' : undefined}
              className={`${input} ${errors.storeUrl ? 'border-[#FF8A80]' : 'border-[#2A2A2E]'}`}
            />
            <FieldError id="err-url" message={errors.storeUrl} />
          </div>

          <fieldset aria-describedby={errors.budget ? 'err-budget' : undefined}>
            <legend className="text-sm font-medium text-[#F5F5F3] mb-1">{f.labels.budget}</legend>
            <p className="text-sm text-[#8E8E93] mb-3">{f.labels.budgetHint}</p>
            <div className="flex flex-wrap gap-2">
              {f.budgets.map((b) => (
                <Chip key={b} name="presupuesto" value={b} checked={budget === b} onChange={() => setBudget(b)}>
                  {b}
                </Chip>
              ))}
            </div>
            <FieldError id="err-budget" message={errors.budget} />
          </fieldset>

          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-[#A6FF4D] text-[#0B0B0C] font-medium px-8 py-4 rounded-full hover:bg-[#b8ff70] transition-colors">
            {f.next} <span aria-hidden="true">→</span>
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="lead-name" className="block text-sm font-medium text-[#F5F5F3] mb-2">
                {f.labels.name}
              </label>
              <input
                id="lead-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={f.labels.namePlaceholder}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'err-name' : undefined}
                className={`${input} ${errors.name ? 'border-[#FF8A80]' : 'border-[#2A2A2E]'}`}
              />
              <FieldError id="err-name" message={errors.name} />
            </div>
            <div>
              <label htmlFor="lead-email" className="block text-sm font-medium text-[#F5F5F3] mb-2">
                {f.labels.email}
              </label>
              <input
                id="lead-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={f.labels.emailPlaceholder}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'err-email' : undefined}
                className={`${input} ${errors.email ? 'border-[#FF8A80]' : 'border-[#2A2A2E]'}`}
              />
              <FieldError id="err-email" message={errors.email} />
            </div>
          </div>

          <div>
            <label htmlFor="lead-message" className="block text-sm font-medium text-[#F5F5F3] mb-2">
              {f.labels.message} <span className="font-normal text-[#8E8E93]">(opcional)</span>
            </label>
            <textarea
              id="lead-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={f.labels.messagePlaceholder}
              className={`${input} border-[#2A2A2E] resize-y`}
            />
          </div>

          <div>
            <label className="flex items-start gap-3 text-sm text-[#9A9A9E] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'err-consent' : undefined}
                className="mt-0.5 w-5 h-5 shrink-0 accent-[#A6FF4D]"
              />
              <span>
                {f.labels.consent}{' '}
                <a href="/privacidad/" target="_blank" className="underline text-[#F5F5F3]">
                  {f.labels.consentLink}
                </a>
                . {f.privacyNote}
              </span>
            </label>
            <FieldError id="err-consent" message={errors.consent} />
          </div>

          {status === 'error' ? (
            <p className="rounded-xl border border-[#FF8A80]/40 bg-[#FF8A80]/10 px-4 py-3 text-sm text-[#FFCFC9]" role="alert">
              {f.errors.send}{' '}
              <a href={`mailto:${config.contact.email}`} className="underline">
                {config.contact.email}
              </a>
              .
            </p>
          ) : null}

          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-1">
            <button type="button" onClick={() => setStep(1)} className="sm:w-auto inline-flex items-center justify-center px-6 py-4 rounded-full border border-[#2A2A2E] text-[#F5F5F3] hover:border-[#6E6E73] transition-colors">
              {f.back}
            </button>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="flex-1 inline-flex items-center justify-center bg-[#A6FF4D] text-[#0B0B0C] font-medium px-6 py-4 rounded-full hover:bg-[#b8ff70] transition-colors disabled:opacity-60"
            >
              {status === 'submitting' ? f.submitting : f.submit}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
