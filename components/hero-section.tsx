"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-line]", {
          yPercent: 110,
          duration: 1,
          ease: "expo.out",
          stagger: 0.09,
        });

        gsap.from("[data-hero-fade]", {
          autoAlpha: 0,
          y: 20,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.08,
          delay: 0.3,
        });

        gsap.to("[data-hero-bg]", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="pocetak"
      ref={sectionRef}
      className="relative isolate flex min-h-[92svh] w-full flex-col justify-end overflow-hidden bg-background pb-16 text-foreground md:min-h-svh"
    >
      <div
        data-hero-bg
        aria-hidden
        className="absolute inset-0 -z-20 scale-110 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1503220178855-e31ec372b8ad?w=2000&q=80&auto=format&fit=crop)",
        }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[image:var(--hero-vignette)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[image:var(--hero-glow)]" />

      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div
          data-hero-fade
          className="text-label mb-6 flex max-w-full items-center gap-3 border border-border/70 bg-background/40 px-4 py-2 text-[var(--primitive-color-limestone-300)] backdrop-blur-sm sm:w-max"
        >
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-ember" />
          <span className="whitespace-normal sm:whitespace-nowrap">Prvi steakhouse u Dalmaciji — od 1974.</span>
        </div>

        <h1 className="font-display max-w-4xl text-[length:var(--hero-title-size)] leading-[var(--hero-title-leading)] font-semibold tracking-[var(--tracking-display)] text-foreground">
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              Vatra, kamen
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              i pravi <em className="text-ember not-italic">gušt</em>.
            </span>
          </span>
        </h1>

        <p
          data-hero-fade
          className="mt-6 max-w-xl text-base leading-relaxed text-[var(--primitive-color-limestone-300)] md:text-lg"
        >
          U staroj gradskoj jezgri Vodica, korak od ACI marine, konoba Gušte
          peče meso na živoj vatri još od 1974. godine — kamene zidine, stare
          dalmatinske uljanice i miris žara koji se ne mijenja.
        </p>

        <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#jelovnik"
            className="text-label rounded-md bg-[var(--button-primary-bg)] px-7 py-3.5 text-[var(--button-primary-fg)] transition-colors duration-(--duration-micro) hover:bg-[var(--button-primary-hover-bg)] hover:text-[var(--button-primary-hover-fg)]"
          >
            Pogledaj jelovnik
          </a>
          <a
            href="#kontakt"
            className="text-label flex items-center gap-2 rounded-md border border-[var(--button-ghost-border)] px-7 py-3.5 text-foreground transition-colors duration-(--duration-micro) hover:border-[var(--button-ghost-hover-border)]"
          >
            <span>Rezervacije i kontakt</span>
            <svg width="6" height="8" viewBox="0 0 6 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M1.25.5 4.75 4l-3.5 3.5" stroke="currentColor" strokeOpacity=".6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div
        data-hero-fade
        className="mt-12 hidden w-full items-center justify-between border-t border-border/70 px-4 py-5 text-label text-[var(--primitive-color-limestone-500)] md:flex md:px-8"
      >
        <span>Mirka Zore bb — Vodice</span>
        <span>Steakhouse &amp; konoba od 1974.</span>
        <span>Uz ACI marinu</span>
      </div>
    </section>
  );
}
