"use client";

import Image from "next/image";
import { AnimatePresence, MotionConfig, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { campaign } from "@/config/campaign";
import heroImage from "../../public/images/hero.jpg";
import logoNegativo from "../../public/brand/logo-negativo.png";
import logoColorido from "../../public/brand/logo.png";
import simbolo from "../../public/brand/simbolo.png";
import { Ornament } from "./Ornament";
import { VipButton } from "./VipButton";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number, y = 16) => ({
  initial: { opacity: 0, y, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1.1, delay, ease: EASE },
});

const inView = (delay = 0, y = 22) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 1, delay, ease: EASE },
});

export function Landing() {
  const { hero, invite, terms, stickyButtonLabel } = campaign;
  const mainButtonRef = useRef<HTMLAnchorElement>(null);
  const mainButtonVisible = useInView(mainButtonRef, { amount: 0.6 });
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setIntroDone(true), 1900);
    return () => window.clearTimeout(t);
  }, []);

  const showSticky = introDone && !mainButtonVisible;

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative overflow-x-clip">
        {/* ───────────── Seção 01 · Abertura ───────────── */}
        <section className="textura relative isolate flex min-h-svh flex-col lg:min-h-[max(100svh,680px)] lg:justify-center">
          {/* Fotografia */}
          <div className="foto-fusao relative h-[54svh] min-h-[330px] max-h-[600px] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:w-[47%]">
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ opacity: { duration: 1.4, ease: "easeOut" }, scale: { duration: 2.8, ease: EASE } }}
            >
              <Image
                src={heroImage}
                alt={hero.imageAlt}
                fill
                priority
                placeholder="blur"
                quality={90}
                sizes="(min-width: 1024px) 47vw, 100vw"
                className="object-cover object-[50%_88%] lg:object-[50%_100%]"
              />
            </motion.div>
            {/* Degradês de leitura */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-terra/95 via-terra/50 to-transparent lg:hidden" />
          </div>

          {/* Grafismos */}
          <Ornament
            className="pointer-events-none absolute -left-[38vw] top-[44svh] -z-10 w-[80vw] text-ouro/45 lg:-left-[16vw] lg:top-[-18vh] lg:w-[44vw] lg:text-ouro/30"
            strokeWidth={0.45}
            delay={0.6}
            rotate
          />

          {/* Marca (mobile: sobre a foto · desktop: topo à esquerda) */}
          <motion.div
            {...fadeUp(0.35, 10)}
            className="absolute inset-x-0 top-[max(1.5rem,env(safe-area-inset-top))] z-10 flex justify-center lg:inset-x-auto lg:left-[7vw] lg:top-10 lg:justify-start"
          >
            <Image src={logoNegativo} alt="Prime Esthetics · Estética Avançada" priority className="h-auto w-[132px] lg:w-[150px]" />
          </motion.div>

          {/* Conteúdo */}
          <div className="relative z-10 -mt-20 flex flex-1 flex-col px-6 pb-32 sm:px-10 lg:mt-0 lg:w-[60%] lg:flex-none lg:px-[7vw] lg:pb-0 lg:pt-24">
            <motion.p {...fadeUp(0.6, 10)} className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-ouro-claro sm:text-xs">
              <span className="h-px w-8 bg-ouro/70" aria-hidden="true" />
              {hero.kicker}
            </motion.p>

            <h1 className="mt-5 font-serif text-creme">
              <span className="sr-only">
                {hero.titleLines.join(" ")} {hero.benefit}
              </span>
              <span aria-hidden="true" className="block">
                {hero.titleLines.map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-[0.06em]">
                    <motion.span
                      className={[
                        "block text-[clamp(4.1rem,21vw,6.6rem)] leading-[0.92] tracking-[-0.02em] lg:text-[clamp(6rem,9.4vw,9.75rem)]",
                        i === 1 ? "pl-[0.55em] italic" : "",
                      ].join(" ")}
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 1.2, delay: 0.75 + i * 0.16, ease: EASE }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </span>
              <motion.span
                aria-hidden="true"
                {...fadeUp(1.25, 14)}
                className="text-ouro-gradiente mt-3 block whitespace-nowrap text-[clamp(1.45rem,7.3vw,2.4rem)] italic leading-tight lg:mt-5 lg:text-[clamp(2.2rem,3.3vw,3.1rem)]"
              >
                {hero.benefit}
              </motion.span>
            </h1>

            <motion.p {...fadeUp(1.45)} className="mt-4 max-w-[30ch] font-sans text-[15px] font-light leading-relaxed text-creme/90 sm:text-base lg:mt-6 lg:text-lg">
              {hero.description}
            </motion.p>

            <motion.p {...fadeUp(1.6)} className="mt-5 flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-ouro-claro sm:text-xs lg:mt-7">
              <Image src={simbolo} alt="" className="h-auto w-3.5 opacity-90" />
              {hero.validity}
            </motion.p>

            {/* Indicador de rolagem (desktop) */}
            <motion.a
              href="#grupo-vip"
              {...fadeUp(2, 0)}
              className="group mt-14 hidden w-fit items-center gap-4 font-sans text-[11px] uppercase tracking-[0.3em] text-creme/70 transition-colors hover:text-creme lg:flex"
            >
              <span className="relative block h-10 w-px overflow-hidden bg-creme/15">
                <span className="linha-rolagem absolute inset-0 bg-ouro" />
              </span>
              {hero.scrollHint}
            </motion.a>
          </div>
        </section>

        {/* ───────────── Seção 02 · Convite ───────────── */}
        <section
          id="grupo-vip"
          className="textura relative isolate overflow-hidden bg-gradient-to-b from-terra via-terra-fundo to-cacau px-6 pb-24 pt-10 sm:px-10 lg:px-[7vw] lg:pb-32 lg:pt-16"
        >
          <Ornament
            className="pointer-events-none absolute -right-[42vw] top-8 -z-10 w-[95vw] text-ouro/30 lg:-right-[8vw] lg:top-auto lg:bottom-[-20vh] lg:w-[46vw]"
            strokeWidth={0.35}
            duration={4}
            delay={0}
            onView
            rotate
          />

          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <motion.div {...inView(0, 10)} className="flex items-center gap-4" aria-hidden="true">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-ouro/80" />
                <motion.span
                  initial={{ clipPath: "circle(0% at 50% 50%)", rotate: -30 }}
                  whileInView={{ clipPath: "circle(75% at 50% 50%)", rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: EASE }}
                  className="block"
                >
                  <Image src={simbolo} alt="" className="h-auto w-7" />
                </motion.span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-ouro/80" />
              </motion.div>

              <motion.h2 {...inView(0.1)} className="mt-7 font-serif text-[clamp(2.5rem,11vw,3.4rem)] leading-[1.02] tracking-[-0.01em] text-creme lg:text-[clamp(3.4rem,5.2vw,5rem)]">
                {invite.title[0]}{" "}
                <em className="text-ouro-gradiente pr-1">{invite.title[1]}</em>
              </motion.h2>
            </div>

            <div className="lg:col-span-5 lg:pb-3">
              <motion.p {...inView(0.2)} className="max-w-[36ch] font-sans text-[15px] font-light leading-relaxed text-creme/90 sm:text-base lg:text-[17px]">
                {invite.text}
              </motion.p>

              <motion.div {...inView(0.3)} className="mt-9 max-w-[24rem]">
                <VipButton ref={mainButtonRef} label={invite.buttonLabel} source="principal" />
                <p className="mt-5 flex items-center gap-2.5 pl-1 font-sans text-[12px] tracking-[0.04em] text-creme/70 sm:text-[13px]">
                  <svg viewBox="0 0 16 16" className="size-3.5 text-ouro" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                    <path d="M8 1.5l5 2v4.2c0 3.1-2.1 5.4-5 6.8-2.9-1.4-5-3.7-5-6.8V3.5l5-2z" strokeLinejoin="round" />
                    <path d="M5.6 8.1l1.7 1.7 3.2-3.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {invite.note}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ───────────── Seção 03 · Encerramento ───────────── */}
        <footer className="relative bg-creme px-6 pb-36 pt-16 text-center text-vinho sm:px-10 lg:pb-16 lg:pt-20">
          <div className="mx-auto flex max-w-xl flex-col items-center">
            <motion.div {...inView(0, 12)}>
              <Image src={logoColorido} alt="Prime Esthetics · Estética Avançada" className="h-auto w-[150px] lg:w-[170px]" />
            </motion.div>
            <span className="mt-8 h-px w-16 bg-ouro" aria-hidden="true" />
            <motion.p {...inView(0.1, 12)} className="mt-8 font-sans text-[13px] leading-[1.75] text-vinho sm:text-sm">
              {terms}
            </motion.p>
          </div>
        </footer>

        {/* Botão fixo (aparece quando o principal sai da tela) */}
        <AnimatePresence>
          {showSticky ? (
            <motion.div
              key="sticky"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-[24rem] lg:inset-x-auto lg:right-8 lg:bottom-8 lg:w-[19rem]"
            >
              <VipButton label={stickyButtonLabel} source="fixo" variant="fixo" />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}

