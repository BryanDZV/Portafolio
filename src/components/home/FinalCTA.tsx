"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { Send } from "lucide-react";
import { AnimatedSplitTitle } from "@/components/ui/AnimatedSplitTitle";
import { STANDARD_EASE } from "@/components/ui/motion-presets";
import type { ProjectsDictionary } from "@/types/ProjectSection";

export function FinalCTA({
  dictionary,
  lang,
}: {
  dictionary: ProjectsDictionary;
  lang: string;
}) {
  return (
    <div className="flex w-full flex-col items-center justify-center px-4 text-center">
      <AnimatedSplitTitle
        as="h2"
        line1={dictionary.cta}
        viewportAmount={0.1}
        className="text-5xl md:text-7xl font-black tracking-tighter text-foreground mb-6 whitespace-nowrap uppercase"
        line1ClassName="text-foreground"
      />

      {/* <p className="mt-6 text-xl md:text-2xl font-extrabold text-projects-subtitle max-w-2xl px-4 whitespace-normal">
        {dictionary.cta_subtitle}
      </p> */}

      <Link
        href={`/${lang}/contacto`}
        className="mt-12 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <m.button
          whileHover={{
            scale: 1.05,
            rotate: 2,
            backgroundColor: "var(--primary)",
          }}
          whileTap={{
            scale: 0.95,
            rotate: -2,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 17,
            ease: STANDARD_EASE,
          }}
          className="flex items-center gap-3 rounded-2xl bg-primary px-10 py-5 text-lg font-medium text-white shadow-xl outline-none transition-colors duration-200 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Send className="w-6 h-6" />
          {dictionary.cta_button}
        </m.button>
      </Link>
    </div>
  );
}
