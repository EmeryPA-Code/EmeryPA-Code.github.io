'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { planner } from '@/content/planner';
import { site } from '@/content/site';
import { captureFirstTouch, getFirstTouch, track } from '@/lib/analytics';
import { FlagArt, HikerArt, trail } from './art';

type Status = 'idle' | 'submitting' | 'error' | 'unlocked';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LAST = trail.length - 1;
// Punto del sendero para cada paso: inicio, un campo, los dos campos, cima.
const STOPS = [0, 17, 36, LAST];
const DOTS_PER_SECOND = 15;

function Scene({ step }: { step: number }) {
  const hiker = useRef<SVGGElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const pos = useRef(0);
  const facing = useRef(1);

  useEffect(() => {
    const target = STOPS[step];
    const place = (p: number, walking: boolean) => {
      const i = Math.min(Math.floor(p), LAST - 1);
      const k = p - i;
      const [ax, ay] = trail[i];
      const [bx, by] = trail[i + 1];
      const dx = (bx - ax) * Math.sign(target - pos.current || 1);
      if (walking && Math.abs(dx) > 3) facing.current = dx > 0 ? 1 : -1;
      if (!walking) facing.current = 1;
      // En la cima se queda junto a la bandera, sin taparla.
      const aside = Math.max(0, p - (LAST - 4)) * 4;
      const hop = walking ? Math.abs(Math.sin(p * Math.PI)) * 2.4 : 0;
      const x = ax + (bx - ax) * k - aside;
      const y = ay + (by - ay) * k + 2 + aside * 0.9 - hop;
      hiker.current?.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${facing.current} 1)`);
      dots.current.forEach((d, n) => d?.classList.toggle('is-walked', n <= p && p > 0));
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || pos.current === target) {
      pos.current = target;
      place(target, false);
      return;
    }

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // La primera marca de tiempo puede ser anterior a `last`: nunca retroceder.
      const delta = (Math.min(Math.max(now - last, 0), 60) / 1000) * DOTS_PER_SECOND;
      last = now;
      const left = target - pos.current;
      if (Math.abs(left) <= delta) {
        pos.current = target;
        place(target, false);
        return;
      }
      pos.current += Math.sign(left) * delta;
      place(pos.current, true);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [step]);

  return (
    <div className="planner-scene" aria-hidden="true">
      <div className="planner-scene-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/planner/scene.webp" alt="" width={4000} height={1204} fetchPriority="high" />
        <svg viewBox="-900 240 2000 602">
          {trail.map(([x, y], i) => (
            <circle
              key={i}
              ref={(el) => {
                dots.current[i] = el;
              }}
              cx={x}
              cy={y}
              r="2.7"
            />
          ))}
          <FlagArt />
          <g ref={hiker} transform={`translate(${trail[0][0]} ${trail[0][1] + 2})`}>
            <HikerArt />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function PlannerLanding() {
  const { form: f, unlocked, youtube } = planner;
  const [status, setStatus] = useState<Status>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const cardRef = useRef<HTMLElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  useEffect(() => {
    captureFirstTouch();
    try {
      if (window.localStorage.getItem(planner.unlockStorageKey) === 'true') setStatus('unlocked');
    } catch {
      // sin localStorage, se pide otra vez el formulario
    }
  }, []);

  const filled = (name.trim() ? 1 : 0) + (EMAIL_RE.test(email.trim()) ? 1 : 0);
  const step = status === 'unlocked' ? 3 : filled;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;

    const data = new FormData(event.currentTarget);
    data.set('name', name.trim());
    data.set('email', email.trim());
    data.set('quiere_novedades', data.has('news') ? 'sí' : 'no');
    data.delete('news');
    data.set('origen', planner.origin);
    data.set('_subject', `Planner 2027: ${name.trim()} ha desbloqueado el PDF`);
    Object.entries(getFirstTouch()).forEach(([key, value]) => data.set(key, value));

    setStatus('submitting');
    try {
      const response = await fetch(`https://formspree.io/f/${site.contactForm.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!response.ok) throw new Error(String(response.status));
    } catch {
      setStatus('error');
      track('form_submit_error', { form: 'planner_2027' });
      return;
    }

    try {
      window.localStorage.setItem(planner.unlockStorageKey, 'true');
    } catch {
      // si no se puede recordar, queda desbloqueado durante esta visita
    }
    setStatus('unlocked');
    track('form_submit_success', { form: 'planner_2027' });
    requestAnimationFrame(() => {
      cardRef.current?.scrollIntoView({ block: 'end' });
      doneRef.current?.focus({ preventScroll: true });
    });
  }

  const trackDownload = () => track('resource_click', { label: 'planner_2027_pdf' });

  return (
    <main id="contenido" className="planner">
      <header className="planner-intro">
        <h1>{planner.title}</h1>
        <p>{planner.subtitle}</p>
      </header>

      <Scene step={step} />

      <section ref={cardRef} className="planner-card" aria-label={f.submit}>
        {status === 'unlocked' ? (
          <div className="planner-unlocked" role="status">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={planner.cover} alt="" width={420} height={593} />
            <div>
              <h2 ref={doneRef} tabIndex={-1}>
                {unlocked.title(name.trim())}
              </h2>
              <p>{unlocked.file}</p>
            </div>
            <a className="planner-button" href={planner.pdf} download onClick={trackDownload}>
              {unlocked.download}
            </a>
            <p className="planner-small">
              <a href={youtube.url} target="_blank" rel="noopener noreferrer" onClick={() => track('resource_click', { label: 'youtube' })}>
                {youtube.label}
              </a>
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            onFocus={() => {
              if (started.current) return;
              started.current = true;
              track('form_start', { form: 'planner_2027' });
            }}
          >
            <div className="planner-fields">
              <label>
                {f.name}
                <input name="name" type="text" required maxLength={60} autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <label>
                {f.email}
                <input name="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
            </div>
            {/* Trampa para bots: si llega rellena, Formspree descarta el envío */}
            <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="planner-trap" />
            <label className="planner-check">
              <input name="news" type="checkbox" />
              {f.news}
            </label>
            <button className="planner-button" type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? f.submitting : f.submit}
            </button>
            {status === 'error' ? (
              <p className="planner-error" role="alert">
                {f.error}{' '}
                <a href={planner.pdf} download onClick={trackDownload}>
                  {f.errorLink}
                </a>
                .
              </p>
            ) : null}
            <p className="planner-small">
              {f.note} <a href="/privacidad/#formularios">{f.privacy}</a>
            </p>
          </form>
        )}
      </section>

      <footer className="planner-credit">{planner.credit}</footer>
    </main>
  );
}
