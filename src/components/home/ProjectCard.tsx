"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { BookOpen, Code2, ExternalLink, Terminal } from "lucide-react";
import { use3DTilt } from "@/hooks/use3DTilt";
import { IconBrandGithub } from "@tabler/icons-react";
import {
  getTechIcon,
  ResolvedTechBadge,
  TechIconGlyph,
} from "@/lib/tech-icons";

// QUE HACE: Agrupa las etiquetas localizadas que necesita la tarjeta.
// POR QUE SE ELIGIO: Mantener el componente presentacional desacoplado del diccionario completo
// evita acoplar el atomo a la estructura i18n y facilita reutilizarlo y testearlo.
export interface ProjectCardLabels {
  viewCode: string;
  viewDemo: string;
  noImage: string;
  more: string;
}

type ProjectCardProps = {
  title: string;
  description?: string;
  imageUrl?: string;
  techStack?: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  moreHref: string;
  labels: ProjectCardLabels;
};
const CARD_PERSPECTIVE_CLASS =
  "w-full h-full flex justify-center pointer-events-auto [perspective:1200px]";

const CARD_SURFACE_CLASS =
  "relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-black/[0.1] bg-white/0 p-4 shadow-2xl transition-colors duration-300 dark:border-border dark:bg-card/0  sm:p-5 md:p-6 lg:p-7";

const CARD_HEADER_CLASS = "shrink-0";

const CARD_TITLE_CLASS =
  "flex items-center gap-2 text-2xl font-bold tracking-tight text-card-project-title md:text-3xl";

const CARD_TITLE_ICON_CLASS = "h-5 w-5 text-primary md:h-6 md:w-6";

const CARD_IMAGE_CLASS =
  "relative mt-4 aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl sm:aspect-[16/9] md:mt-5";

const CARD_BADGES_CLASS = "mt-4 mb-4 flex shrink-0 flex-wrap gap-2";

const CARD_BADGE_CLASS =
  "inline-flex items-center gap-1 rounded-md border border-primary/20 bg-primary/10 px-2 py-1 text-[10px] font-bold font-mono text-primary shadow-sm dark:border-white/10 dark:bg-black/40 dark:text-white sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-[11px]";

const CARD_BADGE_ICON_CLASS = "h-3 w-3 sm:h-4.5 sm:w-5.5";

const CARD_ACTIONS_CLASS =
  "mt-auto flex shrink-0 items-center justify-between border-t border-border pt-4";

const CARD_LINK_CLASS =
  "group flex items-center gap-2 rounded-sm text-sm font-mono text-black underline decoration-transparent underline-offset-4 transition-all duration-200 hover:text-cyan-500 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:text-white dark:hover:text-cyan-400 md:gap-2.5 md:text-base";

const CARD_DEMO_LINK_CLASS =
  "group flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold font-mono text-white shadow-lg transition-all duration-200 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:gap-2.5 md:text-base hover:text-cyan-500";

const CARD_MORE_WRAPPER_CLASS = "mt-4 shrink-0";

const CARD_MORE_LINK_CLASS =
  "flex w-full items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm font-bold font-mono text-primary transition-all duration-200 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-white/10 dark:bg-black/40 dark:text-white";

export function ProjectCard({
  title,
  description,
  imageUrl,
  techStack = [],
  liveUrl,
  githubUrl,
  moreHref,
  labels,
}: ProjectCardProps) {
  const { ref, onMouseMove, onMouseLeave } = use3DTilt();

  const resolvedTechBadges: ResolvedTechBadge[] = useMemo(
    () =>
      techStack.map((tech, index) => ({
        key: `${tech}-${index}`,
        label: tech,
        icon: getTechIcon(tech),
      })),
    [techStack],
  );

  return (
    <div className={CARD_PERSPECTIVE_CLASS}>
      <m.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className={CARD_SURFACE_CLASS}
      >
        <div
          style={{ transform: "translateZ(40px)" }}
          className={CARD_HEADER_CLASS}
        >
          <h3 className={CARD_TITLE_CLASS}>
            <Terminal className={CARD_TITLE_ICON_CLASS} /> {title}
          </h3>
        </div>

        <m.div
          whileHover={{ scale: 1.01, y: -15 }}
          transition={{ type: "spring", stiffness: 320 }}
          className={CARD_IMAGE_CLASS}
        >
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 460px, 520px"
              className="object-cover border border-black/5 shadow-lg dark:border-border"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-xl border border-border bg-secondary/50">
              <span className="font-mono text-sm text-muted-foreground">
                {labels.noImage}
              </span>
            </div>
          )}
        </m.div>

        {description ? (
          <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">
            {description}
          </p>
        ) : null}

        <div
          style={{ transform: "translateZ(60px)" }}
          className={CARD_BADGES_CLASS}
        >
          {resolvedTechBadges.map((badge) => (
            <span key={badge.key} className={CARD_BADGE_CLASS}>
              {badge.icon ? (
                <TechIconGlyph
                  icon={badge.icon}
                  className={CARD_BADGE_ICON_CLASS}
                />
              ) : (
                <Code2 className={CARD_BADGE_ICON_CLASS} />
              )}
              {badge.label}
            </span>
          ))}
        </div>

        <div
          style={{ transform: "translateZ(40px)" }}
          className={CARD_ACTIONS_CLASS}
        >
          {githubUrl ? (
            <m.a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.95 }}
              className={CARD_LINK_CLASS}
            >
              <IconBrandGithub size={16} /> {labels.viewCode}
            </m.a>
          ) : (
            <span />
          )}

          {liveUrl ? (
            <m.a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              whileHover={{ scale: 1.35 }}
              whileTap={{ scale: 0.95 }}
              className={CARD_DEMO_LINK_CLASS}
            >
              <ExternalLink size={14} /> {labels.viewDemo}
            </m.a>
          ) : null}
        </div>

        <div
          style={{ transform: "translateZ(40px)" }}
          className={CARD_MORE_WRAPPER_CLASS}
        >
          <Link
            href={moreHref}
            data-cursor="pointer"
            className={CARD_MORE_LINK_CLASS}
          >
            <BookOpen className="h-4 w-4" />
            {labels.more}
          </Link>
        </div>
      </m.div>
    </div>
  );
}
