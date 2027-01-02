// src/components/atoms/LottieAnimation.tsx
"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { useReducedMotion } from "framer-motion";
import { LottieProps } from "@/types/lottie";

function getStaticFrame(animationData: unknown): number {
  if (typeof animationData === "object" && animationData !== null) {
    const { ip, op } = animationData as { ip?: unknown; op?: unknown };
    if (typeof ip === "number" && typeof op === "number" && op > ip) {
      return Math.floor(ip + (op - ip) / 2);
    }
  }
  return 0;
}

export const LottieAnimation = ({
  animationData,
  className = "",
  loop = true,
  autoplay = true,
}: LottieProps) => {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const staticFrame = useMemo(
    () => getStaticFrame(animationData),
    [animationData],
  );

  const applyMotionPreference = useCallback(() => {
    const lottie = lottieRef.current;
    if (!lottie) return;

    if (prefersReducedMotion) {
      lottie.goToAndStop(staticFrame, true);
    } else if (autoplay) {
      lottie.play();
    }
  }, [prefersReducedMotion, staticFrame, autoplay]);

  useEffect(() => {
    applyMotionPreference();
  }, [applyMotionPreference]);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={loop && !prefersReducedMotion}
        autoplay={autoplay && !prefersReducedMotion}
        onDOMLoaded={applyMotionPreference}
        className="w-full h-full object-contain"
      />
    </div>
  );
};
