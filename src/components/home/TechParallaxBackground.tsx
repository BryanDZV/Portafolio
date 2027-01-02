"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { TECH_STACK, TechIconGlyph, type TechItem } from "@/lib/tech-icons";

export type TechParallaxIntensity = "normal" | "soft";

const INTENSITY_FACTOR: Record<TechParallaxIntensity, number> = {
  normal: 1,
  soft: 0.5,
};

const WRAP_MARGIN = 96;

interface DecorIcon {
  techIndex: number;
  top: string;
  left?: string;
  right?: string;
  sizeClass: string;
  colorClass: string;
  opacity: number;
  speed: number;
  mobileHidden?: boolean;
}

const PURPLE = "text-primary";
const BLUE = "text-blue-600 dark:text-blue-400";

const DECOR_ICONS: DecorIcon[] = [
  {
    techIndex: 0,
    top: "12%",
    left: "1%",
    sizeClass: "h-5 w-5 md:h-10 md:w-10",
    colorClass: PURPLE,
    opacity: 0.4,
    speed: 0.42,
  },
  {
    techIndex: 1,
    top: "10%",
    right: "1%",
    sizeClass: "h-5 w-5 md:h-11 md:w-11",
    colorClass: BLUE,
    opacity: 0.45,
    speed: 0.48,
  },
  {
    techIndex: 5,
    top: "36%",
    left: "2%",
    sizeClass: "h-5 w-5 md:h-8 md:w-8",
    colorClass: BLUE,
    opacity: 0.3,
    speed: 0.32,
  },
  {
    techIndex: 7,
    top: "34%",
    right: "2%",
    sizeClass: "h-5 w-5 md:h-9 md:w-9",
    colorClass: PURPLE,
    opacity: 0.35,
    speed: 0.37,
  },
  {
    techIndex: 2,
    top: "60%",
    left: "1%",
    sizeClass: "h-5 w-5 md:h-11 md:w-11",
    colorClass: PURPLE,
    opacity: 0.35,
    speed: 0.46,
  },
  {
    techIndex: 11,
    top: "58%",
    right: "1%",
    sizeClass: "h-5 w-5 md:h-8 md:w-8",
    colorClass: BLUE,
    opacity: 0.3,
    speed: 0.31,
  },
  {
    techIndex: 3,
    top: "82%",
    left: "3%",
    sizeClass: "h-7 w-7",
    colorClass: PURPLE,
    opacity: 0.3,
    speed: 0.27,
    mobileHidden: true,
  },
  {
    techIndex: 9,
    top: "80%",
    right: "3%",
    sizeClass: "h-10 w-10",
    colorClass: BLUE,
    opacity: 0.35,
    speed: 0.4,
    mobileHidden: true,
  },
  {
    techIndex: 4,
    top: "6%",
    left: "26%",
    sizeClass: "h-6 w-6",
    colorClass: PURPLE,
    opacity: 0.15,
    speed: 0.22,
    mobileHidden: true,
  },
  {
    techIndex: 6,
    top: "45%",
    right: "27%",
    sizeClass: "h-6 w-6",
    colorClass: BLUE,
    opacity: 0.15,
    speed: 0.24,
    mobileHidden: true,
  },
  {
    techIndex: 13,
    top: "92%",
    left: "34%",
    sizeClass: "h-6 w-6",
    colorClass: PURPLE,
    opacity: 0.15,
    speed: 0.2,
    mobileHidden: true,
  },
  {
    techIndex: 8,
    top: "20%",
    right: "35%",
    sizeClass: "h-6 w-6",
    colorClass: BLUE,
    opacity: 0.15,
    speed: 0.23,
    mobileHidden: true,
  },
];

interface ParallaxIconProps {
  tech: TechItem;
  item: DecorIcon;
  index: number;
  factor: number;
  scrollY: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
  viewportHeight: MotionValue<number>;
  shouldReduceMotion: boolean;
}

function ParallaxIcon({
  tech,
  item,
  index,
  factor,
  scrollY,
  scrollYProgress,
  viewportHeight,
  shouldReduceMotion,
}: ParallaxIconProps) {
  const topPercent = Number.parseFloat(item.top);

  const y = useTransform(
    [scrollY, viewportHeight],
    ([latestScrollValue, latestHeightValue]) => {
      const latestScroll = latestScrollValue as number;
      const latestHeight = latestHeightValue as number;

      if (latestHeight <= 0) return 0;

      const span = latestHeight + WRAP_MARGIN;
      const baseTop = (topPercent / 100) * latestHeight;
      const rawTop = baseTop - latestScroll * item.speed;
      const wrappedTop =
        ((((rawTop + WRAP_MARGIN) % span) + span) % span) - WRAP_MARGIN;

      return wrappedTop - baseTop;
    },
  );

  const rotateDirection = index % 2 === 0 ? 1 : -1;
  const rotateEnd = rotateDirection * (1.5 + (index % 3) * 0.75);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, rotateEnd]);

  return (
    <m.span
      style={{
        top: item.top,
        left: item.left,
        right: item.right,
        opacity: item.opacity * factor,
        y: shouldReduceMotion ? 0 : y,
        rotate: shouldReduceMotion ? 0 : rotate,
      }}
      className={[
        "absolute",
        item.sizeClass,
        item.colorClass,
        item.mobileHidden ? "hidden md:block" : "",
      ].join(" ")}
    >
      <TechIconGlyph icon={tech.icon} className="h-full w-full" />
    </m.span>
  );
}

export function TechParallaxBackground({
  intensity = "normal",
}: {
  intensity?: TechParallaxIntensity;
}) {
  const factor = INTENSITY_FACTOR[intensity];
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { scrollY, scrollYProgress } = useScroll();
  const viewportHeight = useMotionValue(0);

  useEffect(() => {
    const updateViewportHeight = () => {
      viewportHeight.set(window.innerHeight);
    };

    updateViewportHeight();
    window.addEventListener("resize", updateViewportHeight);
    return () => window.removeEventListener("resize", updateViewportHeight);
  }, [viewportHeight]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {DECOR_ICONS.map((item, index) => {
        const tech = TECH_STACK[item.techIndex];

        return (
          <ParallaxIcon
            key={`${tech.name}-${index}`}
            tech={tech}
            item={item}
            index={index}
            factor={factor}
            scrollY={scrollY}
            scrollYProgress={scrollYProgress}
            viewportHeight={viewportHeight}
            shouldReduceMotion={shouldReduceMotion}
          />
        );
      })}
    </div>
  );
}

function getPublicRouteKind(pathname: string | null): "home" | "soft" | null {
  const segments = (pathname ?? "").split("/").filter(Boolean);

  if (segments.length === 1) return "home";
  if (
    segments.length === 2 &&
    ["proyectos", "about", "contacto"].includes(segments[1])
  ) {
    return "soft";
  }

  return null;
}

export function PublicTechParallaxBackground() {
  const pathname = usePathname();
  const routeKind = getPublicRouteKind(pathname);

  if (!routeKind) return null;

  return (
    <TechParallaxBackground
      intensity={routeKind === "home" ? "normal" : "soft"}
    />
  );
}
