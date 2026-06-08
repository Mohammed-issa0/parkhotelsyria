"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import LangSwitcher from "./LangSwitcher";
import Button from "../ui/Button";
import { hotelInfo } from "@/lib/hotel-data";

const navItems = [
  { key: "home", href: "" },
  { key: "rooms", href: "/rooms" },
  { key: "gallery", href: "/gallery" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const basePath = `/${locale}`;
  const isActive = (href: string) => {
    const full = href ? `${basePath}${href}` : basePath;
    return pathname === full;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? "bg-primary-dark/95 shadow-lg backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <Link href={basePath} className="flex flex-col">
            <span className="text-lg font-bold text-white md:text-xl">
              {hotelInfo.name[locale as "ar" | "en"]}
            </span>
            <span className="hidden text-xs text-accent sm:block">
              {locale === "ar" ? hotelInfo.name.en : hotelInfo.name.ar}
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href ? `${basePath}${item.href}` : basePath}
                className={`min-h-12 flex items-center text-sm font-medium transition-colors hover:text-accent ${
                  isActive(item.href) ? "text-accent" : "text-white/90"
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <LangSwitcher />
            <Button href={`${basePath}/contact`} variant="primary">
              {t("bookNow")}
            </Button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex min-h-12 min-w-12 items-center justify-center rounded-lg text-white lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: locale === "ar" ? "100%" : "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: locale === "ar" ? "100%" : "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-primary-dark pt-24 lg:hidden"
          >
            <nav className="flex flex-col gap-2 px-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href ? `${basePath}${item.href}` : basePath}
                    className={`flex min-h-14 items-center text-xl font-medium ${
                      isActive(item.href) ? "text-accent" : "text-white"
                    }`}
                  >
                    {t(item.key)}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-4 px-6">
              <LangSwitcher />
              <Button
                href={`${basePath}/contact`}
                variant="primary"
                className="w-full"
              >
                {t("bookNow")}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
