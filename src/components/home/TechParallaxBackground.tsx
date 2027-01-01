"use client";

import { usePathname } from "next/navigation";
import { TECH_STACK, TechIconGlyph } from "@/lib/tech-icons";

export type TechParallaxIntensity = "normal" | "soft";

const INTENSITY_FACTOR: Record<TechParallaxIntensity, number> = {
  normal: 1,
  soft: 0.5,
};

interface DecorIcon {
  techIndex: number;
  top: string;
  left?: string;
  right?: string;
  sizeClass: string;
  colorClass: string;
  opacity: number;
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
  },
  {
    techIndex: 1,
    top: "10%",
    right: "1%",
    sizeClass: "h-5 w-5 md:h-11 md:w-11",
    colorClass: BLUE,
    opacity: 0.45,
  },
  {
    techIndex: 5,
    top: "36%",
    left: "2%",
    sizeClass: "h-5 w-5 md:h-8 md:w-8",
    colorClass: BLUE,
    opacity: 0.3,
  },
  {
    techIndex: 7,
    top: "34%",
    right: "2%",
    sizeClass: "h-5 w-5 md:h-9 md:w-9",
    colorClass: PURPLE,
    opacity: 0.35,
  },
  {
    techIndex: 2,
    top: "60%",
    left: "1%",
    sizeClass: "h-5 w-5 md:h-11 md:w-11",
    colorClass: PURPLE,
    opacity: 0.35,
  },
  {
    techIndex: 11,
    top: "58%",
    right: "1%",
    sizeClass: "h-5 w-5 md:h-8 md:w-8",
    colorClass: BLUE,
    opacity: 0.3,
  },
  {
    techIndex: 3,
    top: "82%",
    left: "3%",
    sizeClass: "h-7 w-7",
    colorClass: PURPLE,
    opacity: 0.3,
    mobileHidden: true,
  },
  {
    techIndex: 9,
    top: "80%",
    right: "3%",
    sizeClass: "h-10 w-10",
    colorClass: BLUE,
    opacity: 0.35,
    mobileHidden: true,
  },
  {
    techIndex: 4,
    top: "6%",
    left: "26%",
    sizeClass: "h-6 w-6",
    colorClass: PURPLE,
    opacity: 0.15,
    mobileHidden: true,
  },
  {
    techIndex: 6,
    top: "45%",
    right: "27%",
    sizeClass: "h-6 w-6",
    colorClass: BLUE,
    opacity: 0.15,
    mobileHidden: true,
  },
  {
    techIndex: 13,
    top: "92%",
    left: "34%",
    sizeClass: "h-6 w-6",
    colorClass: PURPLE,
    opacity: 0.15,
    mobileHidden: true,
  },
  {
    techIndex: 8,
    top: "20%",
    right: "35%",
    sizeClass: "h-6 w-6",
    colorClass: BLUE,
    opacity: 0.15,
    mobileHidden: true,
  },
];

export function TechParallaxBackground({
  intensity = "normal",
}: {
  intensity?: TechParallaxIntensity;
}) {
  const factor = INTENSITY_FACTOR[intensity];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {DECOR_ICONS.map((item, index) => {
        const tech = TECH_STACK[item.techIndex];

        return (
          <span
            key={`${tech.name}-${index}`}
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
              opacity: item.opacity * factor,
            }}
            className={[
              "absolute",
              item.sizeClass,
              item.colorClass,
              item.mobileHidden ? "hidden md:block" : "",
            ].join(" ")}
          >
            <TechIconGlyph icon={tech.icon} className="h-full w-full" />
          </span>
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
