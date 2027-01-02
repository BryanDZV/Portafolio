"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { m } from "framer-motion";
import { Terminal } from "lucide-react";
import { AnimatedSplitTitle } from "@/components/ui/AnimatedSplitTitle";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeroDictionary } from "@/types/HeroDictionary";

export function HeroSection({ dictionary }: { dictionary: HeroDictionary }) {
  const [isMounted, setIsMounted] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setIsMounted(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center justify-center pt-32 pb-20 md:py-20"
    >
      {/* ========= NUEVO: grid 2 columnas ========= */}
      <div className="z-10 grid w-full max-w-7xl items-center gap-20 px-6 md:grid-cols-2 md:px-12 pointer-events-auto">
        {/* ===== COLUMNA IZQUIERDA: TEXTO ===== */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-10">
          {/* Título */}
          <AnimatedSplitTitle
            as="h1"
            line1={dictionary.title}
            viewportAmount={0.35}
            className="text-[clamp(3.25rem,5.5vw,6rem)] font-black tracking-[-0.02em] leading-[0.95]"
            line1ClassName="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-600 to-cyan-600 dark:via-purple-400 dark:to-cyan-400"
          />

          {/* Subtítulo + descripción */}
          <m.p
            initial={{ opacity: 0, y: 20 }}
            animate={isMounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-xl md:text-2xl text-foreground/80 max-w-xl font-medium leading-relaxed"
          >
            <span className="block">{dictionary.subtitle}</span>
            <span className="mt-3 block text-base md:text-lg text-muted-foreground font-normal">
              {dictionary.description}
            </span>
          </m.p>

          {/* Botón CTA */}
          <a href="#proyectos">
            <Button
              size="lg"
              className="h-14 px-10 rounded-2xl bg-primary text-white shadow-xl border-none transition-all duration-200 hover:bg-primary/85 hover:shadow-primary/30 hover:shadow-2xl active:bg-primary/75 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Terminal className="mr-3 h-5 w-5" /> {dictionary.cta_button}
            </Button>
          </a>

          {/* Social Links*/}
          <SocialLinks
            githubAriaLabel={dictionary.socials.githubLabel}
            linkedinAriaLabel={dictionary.socials.linkedinLabel}
            downloadCVLabel={dictionary.socials.downloadCV}
          />
        </div>

        {/* ===== COLUMNA DERECHA: AVATAR ===== */}
        <div className="flex justify-center">
          <div className="relative aspect-square w-[70%] max-w-sm rounded-full bg-linear-to-br from-primary via-purple-500 to-cyan-500 p-1">
            <div className="h-full w-full overflow-hidden rounded-full bg-background">
              <Image
                src="/images/bryan-zavala.jpg"
                alt={dictionary.imageAlt}
                width={1080}
                height={1080}
                sizes="(max-width: 768px) 70vw, (max-width: 1280px) 33vw, 384px"
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Chevron*/}
      {/* <m.div
      animate={shouldAnimateLoops ? { y: [0, 15, 0], opacity: [0.3, 1, 0.3] } : undefined}
      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 text-blue-600 dark:text-blue-400 z-10"
    >
      <ChevronDown className="h-14 w-14" />
    </m.div> */}
    </section>
  );
}
