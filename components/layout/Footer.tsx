import { getTranslations, getLocale } from "next-intl/server";
import Link from "next/link";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { hotelInfo } from "@/lib/hotel-data";

const navItems = [
  { key: "home", href: "" },
  { key: "rooms", href: "/rooms" },
  { key: "gallery", href: "/gallery" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

export default async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const locale = (await getLocale()) as "ar" | "en";
  const basePath = `/${locale}`;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-3 md:px-6">
        <div>
          <h3 className="mb-4 text-xl font-bold text-accent">
            {hotelInfo.name[locale]}
          </h3>
          <p className="leading-relaxed text-white/70">{t("description")}</p>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold">{t("quickLinks")}</h4>
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href ? `${basePath}${item.href}` : basePath}
                  className="text-white/70 transition-colors hover:text-accent"
                >
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold">{t("contactInfo")}</h4>
          <ul className="space-y-4 text-white/70">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-accent" />
              <span>{hotelInfo.address[locale]}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-accent" />
              <a
                href={`tel:${hotelInfo.phone.replace(/\s/g, "")}`}
                className="hover:text-accent"
                dir="ltr"
              >
                {hotelInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-accent" />
              <a
                href={`mailto:${hotelInfo.email}`}
                className="hover:text-accent"
              >
                {hotelInfo.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Globe size={18} className="shrink-0 text-accent" />
              <a
                href={`https://${hotelInfo.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                {hotelInfo.website}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
        © {year} {hotelInfo.name[locale]}. {t("rights")}.
      </div>
    </footer>
  );
}
