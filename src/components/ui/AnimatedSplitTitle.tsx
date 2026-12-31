"use client";

import { useRef, useState, useEffect } from "react";
import { m, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import type { AnimatedSplitTitleProps } from "@/types/AnimatedSplitTitleProps";

export function AnimatedSplitTitle({
  as = "h2",
  line1,
  line2,
  className,
  line1ClassName,
  line2ClassName,
  viewportAmount = 0.8,
}: AnimatedSplitTitleProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const MotionHeading = m[as];
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  // QUE HACE: Guardia de Hidratación (Hydration Guard).
  // POR QUE SE ELIGIO: Es el patrón oficial de React para manejar contenido que difiere entre el Servidor (SSR) y el Cliente (hidratación).
  // COMO FUNCIONA: Silenciamos temporalmente la advertencia del linter para forzar un render en cascada seguro. Así evitamos el "Flicker" (parpadeo) del LCP.
  // APRENDE MAS: https://react.dev/reference/react-dom/client/hydrateRoot
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  // QUE HACE: Define orquestación de entrada para contenedor y letras con control de stagger.
  // POR QUE SE ELIGIO: Separar variantes permite un tuning fino del timing en componentes hijos.
  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  // QUE HACE: Define variantes de caracteres optimizadas para composición de GPU.
  // POR QUE SE ELIGIO: Eliminar `filter: blur()` reduce drásticamente las invalidaciones de pintura y estabiliza el Hilo Principal (Main Thread) en dispositivos móviles.
  const letterVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: [0.2, 0.65, 0.3, 0.9] as const,
      },
    },
  };

  // ==========================================
  // 1. SSR Render (Evita el LCP flicker)
  // ==========================================
  // QUE HACE: Renderiza HTML estático en el servidor.
  // POR QUE SE ELIGIO: Garantiza que Lighthouse y el navegador vean el texto instantáneamente, manteniendo el LCP en un estado óptimo.
  const fullText = [line1, line2].filter(Boolean).join(" ");

  if (!isMounted) {
    const HeadingTag = as;
    return (
      <HeadingTag className={cn("leading-relaxed", className)}>
        <span className="sr-only">{fullText}</span>
        <span className={cn("inline-block", line1ClassName)} aria-hidden="true">
          {line1}
        </span>
        {line2 && (
          <>
            <br />
            <span
              className={cn("inline-block mt-2", line2ClassName)}
              aria-hidden="true"
            >
              {line2}
            </span>
          </>
        )}
      </HeadingTag>
    );
  }

  // ==========================================
  // 2. Client Render (Animación)
  // ==========================================
  return (
    <MotionHeading
      ref={headingRef}
      variants={textContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: viewportAmount }}
      className={cn("leading-relaxed", className)}
    >
      <span className="sr-only">{fullText}</span>
      <TitleContent
        line1={line1}
        line2={line2}
        line1ClassName={line1ClassName}
        line2ClassName={line2ClassName}
        letterVariants={letterVariants}
      />
    </MotionHeading>
  );
}

// ==========================================
// SUBCOMPONENTES (Tipados y Aislados)
// ==========================================

interface TitleContentProps {
  line1: string;
  line2?: string;
  line1ClassName?: string;
  line2ClassName?: string;
  letterVariants: Variants;
}

function AnimatedWords({
  text,
  lineKey,
  letterVariants,
  letterClassName,
}: {
  text: string;
  lineKey: string;
  letterVariants: Variants;
  letterClassName: string;
}) {
  const words = text.split(/\s+/).filter(Boolean);

  return words.map((word, wordIndex) => (
    <span key={`${lineKey}-word-${wordIndex}`}>
      {wordIndex > 0 ? " " : null}
      <span className="inline-block whitespace-nowrap">
        {word.split("").map((char: string, charIndex: number) => (
          <m.span
            key={`${lineKey}-${wordIndex}-${charIndex}`}
            variants={letterVariants}
            aria-hidden="true"
            className={cn("inline-block", letterClassName)}
          >
            {char}
          </m.span>
        ))}
      </span>
    </span>
  ));
}

function TitleContent({
  line1,
  line2,
  line1ClassName,
  line2ClassName,
  letterVariants,
}: TitleContentProps) {
  return (
    <>
      <span
        className={cn(
          "inline-block max-w-full [word-spacing:0.12em]",
          line1ClassName,
        )}
        aria-hidden="true"
      >
        <AnimatedWords
          text={line1}
          lineKey="line1"
          letterVariants={letterVariants}
          letterClassName={line1ClassName ?? ""}
        />
      </span>

      {line2 && (
        <>
          <br />
          <span
            className={cn(
              "inline-block mt-2 max-w-full [word-spacing:0.12em]",
              line2ClassName,
            )}
            aria-hidden="true"
          >
            <AnimatedWords
              text={line2}
              lineKey="line2"
              letterVariants={letterVariants}
              // QUE HACE: Aplica el gradiente por letra y compensa el bounding box.
              // POR QUE SE ELIGIO: Evita que el texto con gradiente se "corte" en los bordes durante la animación (Glitch visual de webkit).
              // Padding y margen negativo equivalentes: evita el recorte del gradiente sin alterar el ancho de la palabra.
              letterClassName="p-[0.18em] -m-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-cyan-400"
            />
          </span>
        </>
      )}
    </>
  );
}
