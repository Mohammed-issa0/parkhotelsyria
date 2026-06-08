"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

export default function LangSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/") || `/${newLocale}`);
  };

  return (
    <div className="flex items-center gap-1 rounded-lg bg-white/10 p-1">
      <button
        onClick={() => switchLocale("ar")}
        className={`min-h-10 min-w-10 rounded-md px-3 text-sm font-semibold transition-colors ${
          locale === "ar"
            ? "bg-accent text-primary-dark"
            : "text-white hover:bg-white/10"
        }`}
        aria-label="العربية"
      >
        AR
      </button>
      <button
        onClick={() => switchLocale("en")}
        className={`min-h-10 min-w-10 rounded-md px-3 text-sm font-semibold transition-colors ${
          locale === "en"
            ? "bg-accent text-primary-dark"
            : "text-white hover:bg-white/10"
        }`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}
