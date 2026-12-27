'use client';

import { useEffect, useRef, useState } from 'react';
import { planner } from '@/content/planner';
import { captureFirstTouch, track } from '@/lib/analytics';
import { FlagArt, HikerArt, trail } from './art';

const LAST = trail.length - 1;
// Punto del sendero para cada paso: inicio, media montaña (al entrar) y cima (al descargar).
const STOPS = [0, 36, LAST];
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
  const { card, youtube } = planner;
  const [step, setStep] = useState(0);

  useEffect(() => {
    captureFirstTouch();
    setStep(1);
  }, []);

  return (
    <main id="contenido" className="planner">
      <header className="planner-intro">
        <h1>{planner.title}</h1>
        <p>{planner.subtitle}</p>
      </header>

      <Scene step={step} />

      <section className="planner-card" aria-labelledby="planner-pdf">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={planner.cover} alt="" width={420} height={593} />
        <div>
          <h2 id="planner-pdf">{card.title}</h2>
          <p>{card.file}</p>
        </div>
        <a
          className="planner-button"
          href={planner.pdf}
          download
          onClick={() => {
            setStep(2);
            track('resource_click', { label: 'planner_2027_pdf' });
          }}
        >
          {card.download}
        </a>
        <p className="planner-small">{card.note}</p>
        <p className="planner-small">
          <a href={youtube.url} target="_blank" rel="noopener noreferrer" onClick={() => track('resource_click', { label: 'youtube' })}>
            {youtube.label}
          </a>
        </p>
      </section>

      <footer className="planner-credit">{planner.credit}</footer>
    </main>
  );
}
