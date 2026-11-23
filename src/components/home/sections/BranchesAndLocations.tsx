"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpLeft, ArrowUpRight, MapPin } from "lucide-react";
import type { Branch } from "@/types";
import { useI18n } from "@/providers/i18n-provider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PIN_COORDS: Record<string, { top: string; left: string }> = {
  sanaa: { top: "51%", left: "30%" },
  aden: { top: "75%", left: "32%" },
  hudayda: { top: "58%", left: "17%" },
  taiz: { top: "71%", left: "23%" },
};

const BranchesAndLocations = ({ Branches }: { Branches: Branch[] }) => {
  const { dict, text, locale } = useI18n();
  const branches = Branches.slice(0, 4);
  const [activeStep, setActiveStep] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeStepRef = useRef(0);

  const currentBranch = branches[activeStep];
  const rtl = locale === "ar";

 useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || branches.length === 0) return;

      // Clone the object so GSAP never mutates PIN_COORDS
      const initialCoords = {
        ...(PIN_COORDS[branches[0].id] ?? { top: "50%", left: "50%" }),
      };

      if (pinRef.current) {
        gsap.set(pinRef.current, initialCoords);
      }

      if (branches.length < 2) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
        onUpdate: ({ progress }) => {
          const segment = 1 / branches.length;
          const step = Math.min(
            branches.length - 1,
            Math.floor(progress / segment),
          );
          const withinStep = Math.min(1, (progress - step * segment) / segment);

          progressRefs.current.forEach((bar, index) => {
            if (!bar) return;
            gsap.set(bar, {
              width:
                index < step
                  ? "100%"
                  : index === step
                    ? `${withinStep * 100}%`
                    : "0%",
            });
          });

          if (step !== activeStepRef.current) {
            activeStepRef.current = step;
            setActiveStep(step);

            // Clone coords here as well before passing to gsap.to
            const coords = {
              ...(PIN_COORDS[branches[step].id] ?? { top: "50%", left: "50%" }),
            };

            gsap.to(pinRef.current, {
              ...coords,
              duration: prefersReducedMotion ? 0 : 0.65,
              ease: "power3.out",
              overwrite: "auto",
            });

            if (contentRef.current && !prefersReducedMotion) {
              gsap.fromTo(
                contentRef.current,
                { opacity: 0.35, y: 8 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.35,
                  ease: "power2.out",
                  overwrite: "auto",
                },
              );
            }
          }
        },
      });
    },
    { scope: containerRef, dependencies: [branches.length] },
  );

  // Allow users to click a pin or progress segment to jump directly to that branch
  const handleSelectStep = (index: number) => {
    const st = scrollTriggerRef.current;
    if (!st || branches.length < 2) return;

    const segment = 1 / branches.length;
    const targetProgress = Math.min(0.999, index * segment + segment * 0.15);
    const targetScroll = st.start + (st.end - st.start) * targetProgress;

    window.scrollTo({
      top: targetScroll,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  if (!currentBranch) return null;

  return (
    <div ref={containerRef} className="overflow-x-clip bg-[#0b0b0b] text-white">
      <section
        ref={sectionRef}
        className="relative h-[300vh] bg-[#0b0b0b]"
        aria-labelledby="branches-title"
      >
        <div className="sticky top-0 flex h-[90dvh] sm:h-[100dvh] min-h-[580px] w-full flex-col overflow-hidden lg:flex-row">
          {/* Map Area */}
          <div className="relative h-[42dvh] min-h-[250px] w-full shrink-0 overflow-hidden bg-[#10100f] lg:h-full lg:flex-1">
            <Image
              src="/images/map.webp"
              alt={
                rtl
                  ? "خريطة اليمن ومواقع فروع الشتيوي"
                  : "Map of Yemen and Al-Shitaiwi branch locations"
              }
              fill
              priority={false}
              sizes="(max-width: 768px) 100vw, calc(100vw - 460px)"
              className="object-fill object-center opacity-75 grayscale"
            />

            {/* Directional gradient respecting RTL and LTR */}
            <div
              className={`absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 to-black/80 ${
                rtl
                  ? "md:bg-gradient-to-l md:from-black/60 md:via-transparent md:to-black/75"
                  : "md:bg-gradient-to-r md:from-black/60 md:via-transparent md:to-black/75"
              }`}
            />

            {/* Section Header */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 p-5 sm:p-8 md:p-10">
              <p className="eyebrow !text-[#d7bd8c]">
                {dict.home.branches.eyebrow}
              </p>
              <h2
                id="branches-title"
                className="mt-1.5 max-w-lg font-display text-2xl leading-tight sm:text-4xl md:text-5xl"
              >
                {dict.home.branches.title}
              </h2>
            </div>

            {/* Interactive Secondary Pins for All Branches */}
            {branches.map((branch, index) => {
              const coords = PIN_COORDS[branch.id];
              if (!coords) return null;
              const isActive = index === activeStep;

              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => handleSelectStep(index)}
                  style={coords}
                  aria-label={text(branch.city)}
                  aria-current={isActive ? "step" : undefined}
                  className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d99f]"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? "size-2 opacity-0"
                        : "size-3 border border-[#d7bd8c]/80 bg-[#0b0b0b]/80 group-hover:scale-125 group-hover:bg-[#d7bd8c]"
                    }`}
                  />
                  <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/80 px-2 py-0.5 text-[10px] tracking-wider text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
                    {text(branch.city)}
                  </span>
                </button>
              );
            })}

            {/* Animated Active Pin */}
            <div
              ref={pinRef}
              className="pointer-events-none absolute z-20"
              aria-hidden="true"
            >
              <div className="relative grid -translate-x-1/2 -translate-y-1/2 place-items-center">
                <span className="absolute size-12 animate-ping rounded-full border border-[#e4c989]/70 motion-reduce:animate-none" />
                <span className="grid size-8 place-items-center rounded-full border-2 border-[#f1d99f] bg-[#a3854f]/70 shadow-[0_0_24px_rgba(215,189,140,.85)]">
                  <span className="size-2 rounded-full bg-white" />
                </span>
              </div>
            </div>

            {/* Map Watermark */}
            <span className="pointer-events-none absolute bottom-4 start-5 z-10 flex items-center gap-2 text-xs tracking-[.2em] text-white/75 sm:bottom-8 sm:start-8 md:bottom-10 md:start-10">
              <MapPin className="size-4 text-[#d7bd8c]" />
              {rtl ? "اليمن" : "YEMEN"}
            </span>
          </div>

          {/* Branch Details Panel */}
          <aside className="relative z-20 flex min-h-0 flex-1 flex-col border-t border-white/10 bg-muted-500 shadow-2xl backdrop-blur-xl lg:w-[460px] lg:max-w-[42vw] lg:flex-none lg:border-s lg:border-t-0">
            <div className="flex h-full flex-col justify-between p-5 sm:p-7 md:p-9 lg:p-11">
              {/* Top Bar */}
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 pb-3.5 text-[10px] uppercase tracking-[.18em] text-white sm:text-[11px]">
                <span>
                  {rtl ? "مواقعنا في اليمن" : "OUR LOCATIONS IN YEMEN"}
                </span>
                <span className="whitespace-nowrap rounded-full border border-[#d7bd8c]/30 bg-[#d7bd8c]/10 px-2.5 py-0.5 text-white">
                  {text(currentBranch.city)}
                </span>
              </div>

              {/* Active Branch Info */}
              <div
                ref={contentRef}
                className="my-auto flex flex-col justify-center py-4 sm:py-6"
                aria-live="polite"
              >
                <p className="mb-2 text-xs tracking-[.2em] text-white">
                  {rtl ? "فرع الشتيوي" : "AL-SHITAIWI BRANCH"}
                </p>
                <h3 className="font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
                  {text(currentBranch.name)}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-white sm:mt-4 sm:leading-7 sm:text-[15px]">
                  {text(currentBranch.address)}
                </p>
                <a
                  href={currentBranch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex w-fit items-center gap-2 border-b border-[#d7bd8c]/70 pb-1.5 text-sm font-medium text-[#f1d99f] transition-colors hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d99f] sm:mt-6"
                >
                  {dict.home.branches.directions}
                  {rtl ? (
                    <ArrowUpLeft className="size-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                  ) : (
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  )}
                </a>
              </div>

              {/* Interactive Step Progress Controls */}
              <div className="shrink-0 space-y-3 border-t border-white/10 pt-4">
                <div
                  className="flex gap-2"
                  role="tablist"
                  aria-label={rtl ? "اختر الفرع" : "Select branch"}
                >
                  {branches.map((branch, index) => (
                    <button
                      key={branch.id}
                      type="button"
                      role="tab"
                      aria-selected={index === activeStep}
                      aria-label={`${text(branch.city)} (${index + 1}/${branches.length})`}
                      onClick={() => handleSelectStep(index)}
                      className="group flex-1 py-1.5 focus:outline-none"
                    >
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15 transition-colors group-hover:bg-white/25">
                        <div
                          ref={(element) => {
                            progressRefs.current[index] = element;
                          }}
                          className="h-full w-0 bg-[#d7bd8c]"
                        />
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[10px] tracking-[.14em] text-white sm:text-[11px]">
                  <span className="font-mono text-white">{`0${activeStep + 1} / 0${branches.length}`}</span>
                  <span>
                    {rtl ? "مرّر أو اختر فرعاً" : "SCROLL OR SELECT A BRANCH"}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default BranchesAndLocations;
