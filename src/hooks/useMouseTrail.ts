import { useEffect, useState } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";

// QUE HACE: Expone la posición real del ratón sin muelles ni retraso y decide
// si el cursor personalizado debe activarse según el dispositivo y la preferencia
// de movimiento reducido.
export function useMouseTrail() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [isVisible, setIsVisible] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateFinePointer = () => {
      setHasFinePointer(mediaQuery.matches);
    };

    updateFinePointer();
    mediaQuery.addEventListener("change", updateFinePointer);
    return () => {
      mediaQuery.removeEventListener("change", updateFinePointer);
    };
  }, []);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const trail1X = useSpring(x, { stiffness: 300, damping: 28, mass: 0.4 });
  const trail1Y = useSpring(y, { stiffness: 300, damping: 28, mass: 0.4 });
  const trail2X = useSpring(x, { stiffness: 180, damping: 24, mass: 0.5 });
  const trail2Y = useSpring(y, { stiffness: 180, damping: 24, mass: 0.5 });
  const trail3X = useSpring(x, { stiffness: 110, damping: 20, mass: 0.6 });
  const trail3Y = useSpring(y, { stiffness: 110, damping: 20, mass: 0.6 });

  useEffect(() => {
    const rootElement = document.documentElement;
    const isCursorEnabled = hasFinePointer && !shouldReduceMotion;

    if (isCursorEnabled) {
      rootElement.classList.add("custom-cursor-enabled");
    } else {
      rootElement.classList.remove("custom-cursor-enabled");
    }
    return () => rootElement.classList.remove("custom-cursor-enabled");
  }, [shouldReduceMotion, hasFinePointer]);

  useEffect(() => {
    if (!hasFinePointer || shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave,
      );
    };
  }, [x, y, shouldReduceMotion, hasFinePointer]);

  return {
    isVisible,
    hasFinePointer,
    shouldReduceMotion,
    x,
    y,
    trail1: { x: trail1X, y: trail1Y },
    trail2: { x: trail2X, y: trail2Y },
    trail3: { x: trail3X, y: trail3Y },
  };
}
