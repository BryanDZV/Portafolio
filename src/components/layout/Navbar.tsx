"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  User,
  Mail,
  LogIn,
  Briefcase,
  LayoutDashboard,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useThemeStore } from "@/store/useThemeStore";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { cn } from "@/lib/utils";

interface NavbarDictionary {
  projects: string;
  about: string;
  contact: string;
  login: string;
  dashboard: string;
  aria: {
    about: string;
    projects: string;
    contact: string;
    login: string;
    dashboard: string;
    switchToLight: string;
    switchToDark: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
  };
}

interface NavbarProps {
  isLoggedIn?: boolean;
  dictionary: NavbarDictionary;
}

const DESKTOP_LINK_CLASS =
  "flex items-center gap-2 rounded-lg border border-transparent px-2.5 py-1.5 text-base font-medium text-muted-foreground outline-none transition-all duration-200 hover:border-primary/50 hover:bg-primary/15 hover:text-primary active:bg-primary/25 dark:hover:bg-primary/25 focus-visible:ring-2 focus-visible:ring-primary";

const MOBILE_LINK_CLASS =
  "flex w-full items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-base font-medium text-muted-foreground outline-none transition-all duration-200 hover:border-primary/50 hover:bg-primary/15 hover:text-primary active:bg-primary/25 dark:hover:bg-primary/25 focus-visible:ring-2 focus-visible:ring-primary";

const THEME_BUTTON_CLASS =
  "flex h-10 w-10 items-center justify-center rounded-full border border-border bg-foreground/10 text-foreground outline-none transition-all duration-200 hover:border-primary hover:bg-primary/20 hover:text-primary active:bg-primary/30 dark:hover:bg-primary/30 focus-visible:ring-2 focus-visible:ring-primary";

export function Navbar({ isLoggedIn = false, dictionary }: NavbarProps) {
  const { isDark, toggleTheme } = useThemeStore();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [isMounted, setIsMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  // QUE HACE: Obtiene la ruta actual (ej: "/es/proyectos") del navegador.
  // POR QUE SE ELIGIO: Permite al cliente saber el idioma actual sin depender de props del servidor.
  const pathname = usePathname();
  // Extraemos el primer segmento ("/es" -> "es"). Fallback a "es" por seguridad.
  const currentLang = pathname?.split("/")[1] || "es";

  const navVariants = {
    hidden: { opacity: 0, y: -24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
      },
    },
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -8 },
    visible: { opacity: 1, y: 0 },
  };

  const menuPanelVariants = {
    hidden: { opacity: 0, y: -12 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
  };

  const navItems = [
    {
      href: `/${currentLang}/#proyectos`,
      label: dictionary.projects,
      ariaLabel: dictionary.aria.projects,
      Icon: Briefcase,
    },
    {
      href: `/${currentLang}/about`,
      label: dictionary.about,
      ariaLabel: dictionary.aria.about,
      Icon: User,
    },
    {
      href: `/${currentLang}/contacto`,
      label: dictionary.contact,
      ariaLabel: dictionary.aria.contact,
      Icon: Mail,
    },
  ];

  const authItem = isLoggedIn
    ? {
        href: `/${currentLang}/dashboard`,
        label: dictionary.dashboard,
        ariaLabel: dictionary.aria.dashboard,
        Icon: LayoutDashboard,
      }
    : {
        href: `/${currentLang}/login`,
        label: dictionary.login,
        ariaLabel: dictionary.aria.login,
        Icon: LogIn,
      };

  const themeAriaLabel = isDark
    ? dictionary.aria.switchToLight
    : dictionary.aria.switchToDark;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setIsMounted(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = () => {
      if (mediaQuery.matches) setIsMenuOpen(false);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    menuPanelRef.current
      ?.querySelector<HTMLElement>("a, button")
      ?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <m.nav
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 pointer-events-none md:px-12"
    >
      <m.div
        variants={navItemVariants}
        className="relative z-50 pointer-events-auto rounded-full border border-border bg-background/70 px-5 py-2 outline-none backdrop-blur-md"
      >
        {/* QUE HACE: El link ahora apunta dinámicamente a la raíz del idioma actual */}
        <Link
          href={`/${currentLang}`}
          className="rounded-sm text-2xl font-black tracking-tighter text-foreground outline-none transition-colors duration-200 hover:text-primary hover:underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-primary"
        >
          ZAVALA<span className="text-primary">.</span>
        </Link>
      </m.div>

      {/* Navegación de escritorio */}
      <m.div
        variants={navItemVariants}
        className="pointer-events-auto relative z-50 hidden items-center gap-6 rounded-full border border-border bg-background/70 px-6 py-2.5 shadow-[0_0_30px_rgba(0,0,0,0.25)] backdrop-blur-md md:flex"
      >
        {navItems.map((item, index) => (
          <div key={item.href} className="flex items-center gap-6">
            {index > 0 && <div className="w-px h-4 bg-border"></div>}
            <m.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
            >
              {/* QUE HACE: Actualizamos los hrefs para respetar el idioma en las anclas */}
              <Link
                href={item.href}
                aria-label={item.ariaLabel}
                className={DESKTOP_LINK_CLASS}
              >
                <item.Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            </m.div>
          </div>
        ))}

        <div className="w-px h-4 bg-border"></div>

        {isLoggedIn && (
          <>
            <m.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
            >
              <Link
                href={authItem.href}
                aria-label={authItem.ariaLabel}
                className={cn(
                  DESKTOP_LINK_CLASS,
                  "border-primary/30 bg-primary/10 text-primary hover:border-primary hover:bg-primary/20 hover:text-primary",
                )}
              >
                <authItem.Icon className="w-4 h-4" />
                <span>{authItem.label}</span>
              </Link>
            </m.div>

            <div className="w-px h-4 bg-border"></div>
          </>
        )}

        {/*  BOTÓN DE IDIOMAS --- */}
        <LanguageSwitcher currentLang={currentLang} />

        {/* --- BOTÓN DE TEMA  --- */}
        <m.button
          type="button"
          onClick={toggleTheme}
          aria-label={themeAriaLabel}
          whileHover={
            shouldReduceMotion ? undefined : { scale: 1.09, rotate: 8 }
          }
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          className="flex items-center justify-center w-9 h-9 rounded-full bg-foreground/10 hover:bg-primary/20 hover:text-primary hover:border-primary active:bg-primary/30 dark:hover:bg-primary/30 border border-border outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary"
        >
          {!isMounted ? (
            <div className="w-4 h-4 opacity-0" />
          ) : isDark ? (
            <Sun className="w-4 h-4 text-yellow-300" />
          ) : (
            <Moon className="w-4 h-4 text-foreground" />
          )}
        </m.button>
      </m.div>

      {/* Controles móviles */}
      <m.div
        variants={navItemVariants}
        className="pointer-events-auto relative z-50 flex items-center gap-2 md:hidden"
      >
        <m.button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          aria-label={
            isMenuOpen ? dictionary.aria.closeMenu : dictionary.aria.openMenu
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/70 text-foreground outline-none backdrop-blur-md transition-all duration-200 hover:border-primary hover:bg-primary/20 hover:text-primary active:bg-primary/30 dark:hover:bg-primary/30 focus-visible:ring-2 focus-visible:ring-primary"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </m.button>
      </m.div>

      {/* Menú móvil */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <m.button
              key="mobile-menu-backdrop"
              type="button"
              aria-label={dictionary.aria.closeMenu}
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="pointer-events-auto fixed inset-0 z-40 cursor-default bg-black/40 backdrop-blur-sm focus-visible:outline-none md:hidden"
            />
            <m.div
              key="mobile-menu"
              ref={menuPanelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label={dictionary.aria.menu}
              variants={menuPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-auto fixed left-4 right-4 top-20 z-50 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-border bg-background/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-label={item.ariaLabel}
                    onClick={closeMenu}
                    className={MOBILE_LINK_CLASS}
                  >
                    <item.Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}

                {isLoggedIn && (
                  <>
                    <div className="my-2 h-px bg-border" />

                    <Link
                      href={authItem.href}
                      aria-label={authItem.ariaLabel}
                      onClick={closeMenu}
                      className={cn(
                        MOBILE_LINK_CLASS,
                        "border-primary/30 bg-primary/10 text-primary hover:border-primary hover:bg-primary/20 hover:text-primary",
                      )}
                    >
                      <authItem.Icon className="h-4 w-4" />
                      <span>{authItem.label}</span>
                    </Link>
                  </>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
                <LanguageSwitcher currentLang={currentLang} />
                <m.button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={themeAriaLabel}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                  className={THEME_BUTTON_CLASS}
                >
                  {!isMounted ? (
                    <div className="w-4 h-4 opacity-0" />
                  ) : isDark ? (
                    <Sun className="w-4 h-4 text-yellow-300" />
                  ) : (
                    <Moon className="w-4 h-4" />
                  )}
                </m.button>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </m.nav>
  );
}
