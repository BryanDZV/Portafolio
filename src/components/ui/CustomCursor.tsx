"use client";

import { m } from "framer-motion";
import { useEffect, useState } from "react";
import { useMouseTrail } from "@/hooks/useMouseTrail";

type CursorMode = "default" | "pointer" | "native";

const NATIVE_CURSOR_SELECTOR =
  'input, textarea, select, [contenteditable="true"]';
const POINTER_SELECTOR =
  'a, button, [role="button"], [data-cursor="pointer"]';

export function CustomCursor() {
  const {
    isVisible,
    hasFinePointer,
    shouldReduceMotion,
    x,
    y,
    trail1,
    trail2,
    trail3,
  } = useMouseTrail();
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    if (!hasFinePointer || shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;

      if (target?.closest(NATIVE_CURSOR_SELECTOR)) {
        setMode("native");
        return;
      }

      if (target?.closest(POINTER_SELECTOR)) {
        setMode("pointer");
        return;
      }

      setMode("default");
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [hasFinePointer, shouldReduceMotion]);

  if (!hasFinePointer || shouldReduceMotion) return null;

  const isPointer = mode === "pointer";
  const isHidden = !isVisible || mode === "native";

  return (
    <>
      <m.div
        aria-hidden="true"
        style={{ x: trail3.x, y: trail3.y }}
        animate={{ opacity: isHidden ? 0 : 0.45 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="pointer-events-none fixed left-0 top-0 z-[99] -ml-[2px] -mt-[2px] h-[4px] w-[4px] rounded-full bg-blue-500"
      />
      <m.div
        aria-hidden="true"
        style={{ x: trail2.x, y: trail2.y }}
        animate={{ opacity: isHidden ? 0 : 0.55 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="pointer-events-none fixed left-0 top-0 z-[99] -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-cyan-400"
      />
      <m.div
        aria-hidden="true"
        style={{ x: trail1.x, y: trail1.y }}
        animate={{ opacity: isHidden ? 0 : 0.6 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="pointer-events-none fixed left-0 top-0 z-[99] -ml-[4px] -mt-[4px] h-[8px] w-[8px] rounded-full bg-purple-400"
      />
      <m.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[100]"
      >
        <m.div
          animate={{
            scale: isPointer ? 0 : 1,
            opacity: isHidden || isPointer ? 0 : 1,
          }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="absolute -left-[4px] -top-[4px] h-[8px] w-[8px] rounded-full bg-cyan-500 dark:bg-cyan-400"
        />
        <m.div
          animate={{
            scale: isPointer ? 1 : 0.5,
            opacity: isHidden || !isPointer ? 0 : 1,
          }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="absolute -left-[16px] -top-[16px] h-[32px] w-[32px] rounded-full border-2 border-cyan-500 bg-transparent dark:border-cyan-400"
        />
      </m.div>
    </>
  );
}
