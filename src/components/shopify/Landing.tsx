import Image from 'next/image';
import { shopify } from '@/content/shopify';
import { config, formatPrice } from '@/content/shopify-config';

import Reveal from './Reveal';
import LeadForm from './LeadForm';

/* ─────────────── Piezas comunes ─────────────── */

const wrap = 'max-w-content mx-auto px-5 md:px-10';

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p className={`text-xs tracking-[0.18em] font-medium mb-5 ${dark ? 'text-[#4B6B1F]' : 'text-[#A6FF4D]'}`}>{children}</p>
  );
}

function Check({ className = 'text-[#A6FF4D]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`w-4 h-4 mt-[3px] shrink-0 ${className}`} fill="none" aria-hidden="true">
      <path d="M3 8.5 6.2 12 13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
      →
    </span>
  );
}

function BrowserFrame({ children, label, className = '' }: { children: React.ReactNode; label?: string; className?: string }) {
  return (
    <div className={`rounded-xl overflow-hidden border border-white/10 bg-[#141416] shadow-2xl shadow-black/50 ${className}`}>
      <div className="flex items-center gap-1.5 px-3 h-7 border-b border-white/10 bg-[#1A1A1D]">
        <span className="w-2 h-2 rounded-full bg-white/15" />
        <span className="w-2 h-2 rounded-full bg-white/15" />
        <span className="w-2 h-2 rounded-full bg-white/15" />
        {label ? <span className="ml-2 truncate text-[10px] text-[#9A9A9E]">{label}</span> : null}
      </div>
      {children}
    </div>
  );
}

/* ─────────────── Hero ─────────────── */

export function Hero() {
  const { hero } = shopify;
  const [main, second, third] = hero.shots;

  return (
    <section id="inicio" className="relative pt-28 md:pt-36 lg:pt-40 pb-16 md:pb-24 overflow-hidden">
      <div className={`${wrap} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center`}>
        <div className="lg:col-span-7">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="font-display font-bold tracking-tight leading-[1.04] text-[38px] sm:text-5xl lg:text-[62px] text-[#F5F5F3] mb-6">
            {hero.headline[0]} <span className="text-[#A6FF4D]">{hero.headline[1]}</span>
          </h1>
          <p className="text-[17px] md:text-lg text-[#A1A1A6] leading-relaxed max-w-[38rem] mb-9">{hero.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <a
              href="#contacto"
              data-track="cta_click"
              data-track-location="hero"
              className="group inline-flex items-center justify-center gap-2 bg-[#A6FF4D] text-[#0B0B0C] font-medium px-7 py-4 rounded-full hover:bg-[#b8ff70] transition-colors"
            >
              {hero.ctaPrimary} <Arrow />
            </a>
            <a
              href="#proyectos"
              data-track="cta_click"
              data-track-location="hero_secundario"
              className="inline-flex items-center justify-center px-7 py-4 rounded-full border border-[#2A2A2E] text-[#F5F5F3] hover:border-[#6E6E73] transition-colors"
            >
              {hero.ctaSecondary}
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#9A9A9E]">
            {hero.reassurance.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <Check />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-[460px] lg:max-w-none aspect-[5/5.4] sm:aspect-[5/4.6] lg:aspect-[5/6]">
            <BrowserFrame label={second.caption} className="absolute left-0 top-[6%] w-[62%] -rotate-[3deg] opacity-90">
              <Image src={second.src} alt={second.alt} width={second.width} height={second.height} sizes="(min-width:1024px) 300px, 60vw" className="w-full h-auto" />
            </BrowserFrame>
            <BrowserFrame label={third.caption} className="absolute left-[4%] bottom-[4%] w-[58%] rotate-[2deg] opacity-90">
              <Image src={third.src} alt={third.alt} width={third.width} height={third.height} sizes="(min-width:1024px) 280px, 56vw" className="w-full h-auto" />
            </BrowserFrame>
            <BrowserFrame label={main.caption} className="absolute right-0 top-0 w-[58%]">
              <Image
                src={main.src}
                alt={main.alt}
                width={main.width}
                height={main.height}
                priority
                sizes="(min-width:1024px) 300px, 55vw"
                className="w-full h-auto"
              />
            </BrowserFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Confianza ─────────────── */

export function TrustBar() {
  const { trust } = shopify;
  return (
    <section aria-label={trust.label} className="border-y border-[#1F1F22] py-8 md:py-10">
      <div className={`${wrap} flex flex-col md:flex-row md:items-center gap-6 md:gap-12`}>
        <p className="text-sm text-[#9A9A9E] shrink-0">{trust.label}</p>
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
          {trust.items.map((logo) => (
            <li key={logo.alt} className="h-11 md:h-12 flex items-center">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                sizes="120px"
                className="h-full w-auto max-w-[130px] object-contain brightness-0 invert opacity-70"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────── Problemas ─────────────── */

export function Problems() {
  const { problems } = shopify;
  return (
    <section id="problemas" className="py-20 md:py-32 scroll-mt-20">
      <div className={`${wrap} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16`}>
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          <Reveal>
            <Eyebrow>{problems.tag}</Eyebrow>
            <h2 className="font-display font-bold tracking-tight leading-[1.08] text-3xl md:text-[44px] text-[#F5F5F3] mb-6">{problems.headline}</h2>
            <p className="text-[#A1A1A6] leading-relaxed mb-8">{problems.intro}</p>
            <a href="#contacto" data-track="cta_click" data-track-location="problemas" className="group inline-flex items-center gap-2 text-[#A6FF4D] font-medium">
              {problems.cta} <Arrow />
            </a>
          </Reveal>
        </div>
        <ol className="lg:col-span-7 border-t border-[#2A2A2E]">
          {problems.items.map((item, i) => (
            <li key={item.problem} className="border-b border-[#2A2A2E]">
              <Reveal delay={i * 40} className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-6 md:py-7">
                <span className="font-display text-sm text-[#8E8E93] tabular-nums pt-1">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-display text-lg md:text-xl text-[#F5F5F3] leading-snug mb-2">{item.problem}</p>
                  <p className="text-[15px] text-[#9A9A9E] leading-relaxed">
                    <span className="text-[#A6FF4D]">Cómo lo resuelvo: </span>
                    {item.fix}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────── Servicios ─────────────── */

export function Services() {
  const { services } = shopify;
  const L = services.labels;
  return (
    <section id="servicios" className="py-20 md:py-32 bg-[#111113] scroll-mt-20">
      <div className={wrap}>
        <Reveal className="max-w-3xl mb-14 md:mb-20">
          <Eyebrow>{services.tag}</Eyebrow>
          <h2 className="font-display font-bold tracking-tight leading-[1.08] text-3xl md:text-[44px] text-[#F5F5F3]">
            {services.headline[0]} <span className="text-[#9A9A9E]">{services.headline[1]}</span>
          </h2>
        </Reveal>

        <div className="space-y-6">
          {services.items.map((s) => (
            <Reveal key={s.id}>
              <article className="rounded-3xl border border-[#2A2A2E] bg-[#0B0B0C] overflow-hidden">
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-6 md:px-10 pt-8 md:pt-10 pb-6 md:pb-8 border-b border-[#1F1F22]">
                  <div>
                    <span className="font-display text-sm text-[#A6FF4D] tabular-nums">{s.number}</span>
                    <h3 className="font-display font-bold text-2xl md:text-[34px] leading-tight text-[#F5F5F3] mt-2">
                      <a href={s.page} className="hover:text-[#A6FF4D] transition-colors">
                        {s.title}
                      </a>
                    </h3>
                  </div>
                  <span className="self-start md:self-auto inline-flex items-center rounded-full border border-[#2A2A2E] px-4 py-1.5 text-xs tracking-[0.08em] uppercase text-[#D6D6D3]">
                    {s.model}
                  </span>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-4 px-6 md:px-10 py-7 md:py-9 border-b lg:border-b-0 lg:border-r border-[#1F1F22]">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8E8E93] mb-3">{L.forWho}</p>
                    <p className="text-[#F5F5F3] leading-relaxed">{s.forWho}</p>
                  </div>
                  <div className="lg:col-span-4 px-6 md:px-10 py-7 md:py-9 border-b lg:border-b-0 lg:border-r border-[#1F1F22]">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8E8E93] mb-3">{L.problems}</p>
                    <ul className="space-y-3">
                      {s.problems.map((pr) => (
                        <li key={pr} className="flex items-start gap-3 text-[15px] text-[#A1A1A6] leading-relaxed">
                          <span aria-hidden="true" className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-[#FF8A80]" />
                          {pr}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-4 px-6 md:px-10 py-7 md:py-9 bg-[#A6FF4D]/[0.03]">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#A6FF4D] mb-3">{L.value}</p>
                    <p className="text-[#F5F5F3] leading-relaxed mb-4">{s.value}</p>
                    <ul className="space-y-2">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-[15px] text-[#A1A1A6]">
                          <Check />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 md:px-10 py-6 border-t border-[#1F1F22]">
                  <a href={s.page} className="text-sm text-[#9A9A9E] underline underline-offset-4 hover:text-[#F5F5F3]">
                    Ver el servicio en detalle
                  </a>
                  <a
                    href="#contacto"
                    data-service={s.id}
                    data-track="service_cta_click"
                    data-track-label={s.id}
                    data-track-location="servicios"
                    className="group inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#F5F5F3] text-[#0B0B0C] font-medium px-7 py-3.5 rounded-full hover:bg-[#A6FF4D] transition-colors"
                  >
                    {s.cta} <Arrow />
                  </a>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Portfolio (sección clara) ─────────────── */

export function Portfolio() {
  const { portfolio } = shopify;
  const [featured, ...rest] = portfolio.items;

  return (
    <section id="proyectos" className="paper bg-[#F2F0EA] text-[#111111] py-20 md:py-32 scroll-mt-20">
      <div className={wrap}>
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <Eyebrow dark>{portfolio.tag}</Eyebrow>
            <h2 className="font-display font-bold tracking-tight leading-[1.08] text-3xl md:text-[44px]">{portfolio.headline}</h2>
          </div>
          <p className="lg:col-span-5 lg:pt-10 text-[#55534D] leading-relaxed">{portfolio.intro}</p>
        </Reveal>

        {/* Proyecto destacado */}
        <Reveal>
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20 md:mb-28">
            <div className="lg:col-span-7 relative">
              <div className="relative grid grid-cols-5 gap-4 items-end">
                {featured.image ? (
                  <div className="col-span-3 rounded-xl overflow-hidden shadow-2xl shadow-black/20 border border-black/10">
                    <Image src={featured.image.src} alt={featured.image.alt} width={featured.image.width} height={featured.image.height} sizes="(min-width:1024px) 420px, 60vw" className="w-full h-auto" />
                  </div>
                ) : null}
                {featured.secondaryImage ? (
                  <div className="col-span-2 rounded-xl overflow-hidden shadow-xl shadow-black/15 border border-black/10 mb-10">
                    <Image
                      src={featured.secondaryImage.src}
                      alt={featured.secondaryImage.alt}
                      width={featured.secondaryImage.width}
                      height={featured.secondaryImage.height}
                      sizes="(min-width:1024px) 280px, 40vw"
                      className="w-full h-auto"
                    />
                  </div>
                ) : null}
              </div>
            </div>
            <CaseBody item={featured} />
          </article>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {rest.map((item) => (
            <Reveal key={item.name}>
              <article className="h-full rounded-2xl bg-white border border-[#DAD6CC] overflow-hidden flex flex-col">
                {item.image ? (
                  <div className="border-b border-[#DAD6CC]">
                    <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} sizes="(min-width:768px) 560px, 100vw" className="w-full h-auto" />
                  </div>
                ) : 'logo' in item && item.logo ? (
                  <div className="h-48 md:h-56 flex items-center justify-center bg-[#E9E6DD] border-b border-[#DAD6CC]">
                    <Image src={item.logo} alt={`Logotipo de ${item.name}`} width={772} height={1083} sizes="120px" className="h-28 w-auto object-contain" />
                  </div>
                ) : null}
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <CaseBody item={item} compact />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col sm:flex-row sm:items-center gap-4 justify-between border-t border-[#DAD6CC] pt-8">
          <p className="text-[#55534D]">¿Quieres que tu tienda sea el siguiente proyecto?</p>
          <a
            href="#contacto"
            data-track="cta_click"
            data-track-location="proyectos"
            className="group inline-flex items-center justify-center gap-2 bg-[#111111] text-[#F5F5F3] font-medium px-7 py-4 rounded-full hover:bg-[#2A2A2E] transition-colors"
          >
            {portfolio.cta} <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

type CaseItem = (typeof shopify.portfolio.items)[number];

function CaseBody({ item, compact = false }: { item: CaseItem; compact?: boolean }) {
  return (
    <div className={compact ? 'flex flex-col flex-1' : 'lg:col-span-5'}>
      <p className="text-xs tracking-[0.14em] uppercase text-[#55534D] mb-3">
        {item.type} · {item.year}
      </p>
      <h3 className={`font-display font-bold tracking-tight mb-6 ${compact ? 'text-2xl' : 'text-3xl md:text-4xl'}`}>{item.name}</h3>
      <dl className="space-y-5 text-[15px] leading-relaxed">
        <div>
          <dt className="font-medium mb-1">El reto</dt>
          <dd className="text-[#55534D]">{item.problem}</dd>
        </div>
        <div>
          <dt className="font-medium mb-1">Lo que hice</dt>
          <dd className="text-[#55534D]">{item.solution}</dd>
        </div>
        <div>
          <dt className="sr-only">Trabajo realizado</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {item.work.map((w) => (
                <li key={w} className="text-xs rounded-full border border-[#CFCABE] px-3 py-1 text-[#3A3833]">
                  {w}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        {item.metrics.length || item.resultNote ? (
          <div className="border-t border-[#DAD6CC] pt-5">
            <dt className="font-medium mb-2">Resultado</dt>
            <dd className="text-[#55534D]">
              {item.metrics.length ? (
                <span className="flex flex-wrap gap-6 mb-2">
                  {item.metrics.map((m) => (
                    <span key={m.label}>
                      <span className="block font-display text-3xl font-bold text-[#111111]">{m.value}</span>
                      <span className="text-sm">{m.label}</span>
                    </span>
                  ))}
                </span>
              ) : null}
              {item.resultNote}
            </dd>
          </div>
        ) : null}
      </dl>
      {item.before && item.after ? (
        <div className="grid grid-cols-2 gap-3 mt-6">
          {[
            { label: 'Antes', img: item.before },
            { label: 'Después', img: item.after },
          ].map(({ label, img }) => (
            <figure key={label}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} loading="lazy" className="w-full rounded-lg border border-[#DAD6CC]" />
              <figcaption className="text-xs text-[#55534D] mt-1.5">{label}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
      {item.url ? (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          data-track="project_click"
          data-track-label={item.name}
          className={`group inline-flex items-center gap-2 font-medium underline underline-offset-4 decoration-[#CFCABE] hover:decoration-[#111111] ${compact ? 'mt-auto pt-6' : 'mt-8'}`}
        >
          {item.urlLabel} <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </div>
  );
}

/* ─────────────── Diferenciación + quién hay detrás ─────────────── */

export function Difference() {
  const { difference: d } = shopify;
  return (
    <section id="por-que" className="py-20 md:py-32 scroll-mt-20">
      <div className={wrap}>
        <Reveal className="max-w-4xl mb-12 md:mb-16">
          <Eyebrow>{d.tag}</Eyebrow>
          <h2 className="font-display font-bold tracking-tight leading-[1.1] text-3xl md:text-[44px] text-[#F5F5F3]">{d.headline}</h2>
        </Reveal>

        <Reveal>
          <div className="rounded-2xl border border-[#2A2A2E] overflow-hidden">
            <div className="hidden md:grid grid-cols-12 bg-[#141416] text-xs tracking-[0.14em] uppercase">
              <span className="col-span-3 px-6 py-4 text-[#8E8E93]" />
              <span className="col-span-4 px-6 py-4 text-[#8E8E93]">{d.genericLabel}</span>
              <span className="col-span-5 px-6 py-4 text-[#A6FF4D]">{d.meLabel}</span>
            </div>
            <ul className="divide-y divide-[#2A2A2E]">
              {d.rows.map((row) => (
                <li key={row.topic} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-0 px-5 md:px-0 py-5 md:py-0">
                  <span className="md:col-span-3 md:px-6 md:py-5 font-display text-[#F5F5F3]">{row.topic}</span>
                  <span className="md:col-span-4 md:px-6 md:py-5 text-[15px] text-[#8E8E93]">
                    <span className="md:hidden text-xs uppercase tracking-[0.12em] mr-2">{d.genericLabel}:</span>
                    {row.generic}
                  </span>
                  <span className="md:col-span-5 md:px-6 md:py-5 text-[15px] text-[#F5F5F3] flex items-start gap-2 md:bg-[#A6FF4D]/[0.04]">
                    <Check />
                    {row.me}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="mt-16 md:mt-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-4">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#2A2A2E] max-w-sm">
                <Image src={d.about.portrait.src} alt={d.about.portrait.alt} fill sizes="(min-width:768px) 360px, 90vw" className="object-cover" />
              </div>
            </div>
            <div className="md:col-span-8">
              <Eyebrow>{d.about.tag}</Eyebrow>
              <p className="font-display text-2xl md:text-3xl text-[#F5F5F3] mb-6">{d.about.name}</p>
              <div className="space-y-4 text-[#A1A1A6] leading-relaxed max-w-2xl mb-10">
                {d.about.paragraphs.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <dl className="grid grid-cols-3 gap-4 max-w-2xl">
                {d.about.facts.map((f) => (
                  <div key={f.label} className="border-l border-[#2A2A2E] pl-4">
                    <dt className="sr-only">{f.label}</dt>
                    <dd className="font-display text-xl md:text-2xl font-bold text-[#F5F5F3]">{f.value}</dd>
                    <dd className="text-xs md:text-sm text-[#9A9A9E] mt-1">{f.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────── Metodología ─────────────── */

export function Process() {
  const { process } = shopify;
  return (
    <section id="metodologia" className="py-20 md:py-32 bg-[#111113] scroll-mt-20">
      <div className={wrap}>
        <Reveal className="max-w-3xl mb-14 md:mb-16">
          <Eyebrow>{process.tag}</Eyebrow>
          <h2 className="font-display font-bold tracking-tight leading-[1.08] text-3xl md:text-[44px] text-[#F5F5F3]">{process.headline}</h2>
        </Reveal>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#2A2A2E] rounded-2xl overflow-hidden border border-[#2A2A2E]">
          {process.steps.map((s, i) => (
            <li key={s.number} className="bg-[#111113]">
              <Reveal delay={i * 60} className="h-full p-6 md:p-8 flex flex-col">
                <span aria-hidden="true" className="font-display text-5xl font-bold text-[#3A3A3F] mb-8">{s.number}</span>
                <h3 className="font-display text-xl font-bold text-[#F5F5F3] mb-3">{s.title}</h3>
                <p className="text-[15px] text-[#9A9A9E] leading-relaxed mb-8">{s.text}</p>
                <p className="mt-auto text-sm text-[#F5F5F3] border-t border-[#2A2A2E] pt-4">
                  <span className="block text-xs uppercase tracking-[0.14em] text-[#A6FF4D] mb-1">Recibes</span>
                  {s.deliverable}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────── Cómo empezar: auditoría de entrada o propuesta a medida ─────────────── */

export function Engagement() {
  const { engagement: e } = shopify;
  return (
    <section id="empezar" className="paper bg-[#F2F0EA] text-[#111111] py-20 md:py-32 scroll-mt-20">
      <div className={wrap}>
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-6">
            <Eyebrow dark>{e.tag}</Eyebrow>
            <h2 className="font-display font-bold tracking-tight leading-[1.08] text-3xl md:text-[44px]">{e.headline}</h2>
          </div>
          <p className="lg:col-span-6 lg:pt-10 text-[#55534D] leading-relaxed">{e.intro}</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <Reveal className="lg:col-span-7">
            <article className="h-full rounded-3xl bg-[#111111] text-[#F5F5F3] p-7 md:p-10 flex flex-col shadow-2xl shadow-black/25">
              <p className="text-xs tracking-[0.14em] uppercase text-[#A6FF4D] mb-4">{e.audit.label}</p>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
                <h3 className="font-display text-2xl md:text-3xl font-bold">{e.audit.name}</h3>
                <p className="shrink-0">
                  <span className="text-sm text-[#A1A1A6]">{e.audit.fromLabel} </span>
                  <span className="font-display text-4xl font-bold">{formatPrice('auditoria')}</span>
                  <span className="text-sm text-[#A1A1A6] ml-1">{e.audit.vatLabel}</span>
                </p>
              </div>
              <p className="text-[#A1A1A6] leading-relaxed mb-8 max-w-xl">{e.audit.desc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                {e.audit.scope.map((block, i) => (
                  <div key={block.label}>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8E8E93] mb-3">{block.label}</p>
                    <ul className="space-y-2.5">
                      {block.items.map((it) => (
                        <li key={it} className="flex items-start gap-2.5 text-[15px] text-[#D6D6D3]">
                          {i === 0 ? <Check /> : <span aria-hidden="true" className="w-4 shrink-0 text-center text-[#8E8E93]">—</span>}
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="rounded-2xl border border-[#A6FF4D]/25 bg-[#A6FF4D]/[0.06] px-5 py-4 text-[15px] text-[#D6D6D3] leading-relaxed mb-8">{e.audit.idealFor}</p>
              <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-[#2A2A2E] pt-6 mb-8">
                {e.audit.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#8E8E93] mb-1">{f.label}</dt>
                    <dd className="font-display text-lg">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="#contacto"
                data-service="auditoria"
                data-track="service_cta_click"
                data-track-label="auditoria"
                data-track-location="como_empezar"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#A6FF4D] text-[#0B0B0C] px-7 py-4 font-medium hover:bg-[#b8ff70] transition-colors"
              >
                {e.audit.cta} <Arrow />
              </a>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={80}>
            <article className="h-full rounded-3xl bg-white border border-[#DAD6CC] p-7 md:p-10 flex flex-col">
              <p className="text-xs tracking-[0.14em] uppercase text-[#4B6B1F] mb-4">{e.custom.label}</p>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">{e.custom.name}</h3>
              <p className="text-[#55534D] leading-relaxed mb-7">{e.custom.desc}</p>
              <ul className="divide-y divide-[#E4E0D6] border-y border-[#E4E0D6] mb-7">
                {e.custom.types.map((t) => (
                  <li key={t.name} className="flex items-center justify-between gap-4 py-3.5">
                    <span className="font-medium">{t.name}</span>
                    <span className="text-sm text-[#55534D] text-right">{t.model}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs uppercase tracking-[0.14em] text-[#55534D] mb-3">{e.custom.factorsTitle}</p>
              <ul className="flex flex-wrap gap-2 mb-7">
                {e.custom.factors.map((f) => (
                  <li key={f} className="text-sm rounded-full border border-[#CFCABE] px-3 py-1 text-[#3A3833]">
                    {f}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-[#55534D] mb-8">{e.custom.note}</p>
              <a
                href="#contacto"
                data-service="asesoramiento"
                data-track="cta_click"
                data-track-location="propuesta_personalizada"
                className="group mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] text-[#F5F5F3] px-7 py-4 font-medium hover:bg-[#2A2A2E] transition-colors"
              >
                {e.custom.cta} <Arrow />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Oferta de captación + formulario ─────────────── */

export function LeadSection() {
  const { lead } = shopify;
  return (
    <section id="contacto" className="py-20 md:py-32 scroll-mt-16">
      <div className={`${wrap} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16`}>
        <div className="lg:col-span-5">
          <Eyebrow>{lead.tag}</Eyebrow>
          <h2 className="font-display font-bold tracking-tight leading-[1.08] text-3xl md:text-[44px] text-[#F5F5F3] mb-6">{lead.headline}</h2>
          <p className="text-[#A1A1A6] leading-relaxed mb-10">{lead.text}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-px bg-[#2A2A2E] rounded-2xl overflow-hidden border border-[#2A2A2E]">
            {[lead.compare.free, lead.compare.paid].map((col, i) => (
              <div key={col.title} className={i === 0 ? 'bg-[#141416] p-6' : 'bg-[#0F0F11] p-6'}>
                <p className={`text-xs uppercase tracking-[0.14em] mb-2 ${i === 0 ? 'text-[#A6FF4D]' : 'text-[#8E8E93]'}`}>{col.price}</p>
                <p className="font-display text-lg font-bold text-[#F5F5F3] mb-4">{col.title}</p>
                <ul className="space-y-2">
                  {col.items.map((it) => (
                    <li key={it} className="flex items-start gap-2 text-sm text-[#9A9A9E]">
                      <Check className={i === 0 ? 'text-[#A6FF4D]' : 'text-[#8E8E93]'} />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#9A9A9E]">
            ¿Prefieres escribirme directamente?{' '}
            <a href={`mailto:${config.contact.email}`} className="text-[#F5F5F3] underline underline-offset-4">
              {config.contact.email}
            </a>
            {config.contact.whatsapp ? (
              <>
                {' '}
                o{' '}
                <a href={`https://wa.me/${config.contact.whatsapp}`} data-track="whatsapp_click" className="text-[#F5F5F3] underline underline-offset-4">
                  WhatsApp
                </a>
              </>
            ) : null}
            {config.contact.bookingUrl ? (
              <>
                {' '}
                ·{' '}
                <a href={config.contact.bookingUrl} data-track="booking_click" target="_blank" rel="noopener noreferrer" className="text-[#F5F5F3] underline underline-offset-4">
                  Reservar una llamada
                </a>
              </>
            ) : null}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#2A2A2E] bg-[#141416] p-6 sm:p-8 md:p-10">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── FAQ ─────────────── */

export function Faq() {
  const { faq } = shopify;
  return (
    <section id="faq" className="py-20 md:py-32 bg-[#111113] scroll-mt-20">
      <div className={`${wrap} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16`}>
        <div className="lg:col-span-4">
          <Eyebrow>{faq.tag}</Eyebrow>
          <h2 className="font-display font-bold tracking-tight leading-[1.1] text-3xl md:text-4xl text-[#F5F5F3]">{faq.headline}</h2>
        </div>
        <div className="lg:col-span-8 border-t border-[#2A2A2E]">
          {faq.items.map((item) => (
            <details key={item.question} className="faq-item group border-b border-[#2A2A2E]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left">
                <h3 className="font-display text-lg text-[#F5F5F3]">{item.question}</h3>
                <span aria-hidden="true" className="shrink-0 w-8 h-8 rounded-full border border-[#2A2A2E] flex items-center justify-center text-[#A6FF4D] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-6 pr-12 text-[#A1A1A6] leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Recursos para quien aún no está listo ─────────────── */

export function Resources() {
  const { resources } = shopify;
  return (
    <section aria-labelledby="recursos-titulo" className="py-16 md:py-20 border-b border-[#1F1F22]">
      <div className={`${wrap} grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}>
        <div className="lg:col-span-4">
          <Eyebrow>{resources.tag}</Eyebrow>
          <h2 id="recursos-titulo" className="font-display text-2xl font-bold text-[#F5F5F3]">
            {resources.headline}
          </h2>
        </div>
        <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {resources.items.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                data-track="resource_click"
                data-track-label={r.href}
                className="group block h-full rounded-2xl border border-[#2A2A2E] p-6 hover:border-[#6E6E73] transition-colors"
              >
                <p className="font-display text-lg font-bold text-[#F5F5F3] mb-2">{r.title}</p>
                <p className="text-sm text-[#9A9A9E] mb-5">{r.text}</p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#A6FF4D]">
                  {r.cta} <Arrow />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────── CTA final ─────────────── */

export function FinalCta() {
  const { finalCta } = shopify;
  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-[#A6FF4D]/[0.08] blur-3xl" />
      <div className={`${wrap} relative text-center`}>
        <Reveal>
          <h2 className="font-display font-bold tracking-tight leading-[1.05] text-[34px] sm:text-5xl md:text-6xl text-[#F5F5F3] max-w-4xl mx-auto mb-6">{finalCta.headline}</h2>
          <p className="text-lg text-[#A1A1A6] max-w-2xl mx-auto mb-10">{finalCta.text}</p>
          <a
            href="#contacto"
            data-track="cta_click"
            data-track-location="cta_final"
            className="group inline-flex items-center justify-center gap-2 bg-[#A6FF4D] text-[#0B0B0C] text-lg font-medium px-9 py-5 rounded-full hover:bg-[#b8ff70] transition-colors"
          >
            {finalCta.cta} <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
