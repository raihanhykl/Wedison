import { notFound } from "next/navigation";
import OjolClient from "./client";
import { getSEOMetadata } from "@/app/lib/seo1";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo/schema";
import type { Locale } from "@/app/lib/locale";
import { getPricing } from "@/lib/cms/api";
import { ojolProgramsFrom } from "./programs";
import { isOjolActive } from "@/lib/ojol/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  // Program disembunyikan: jangan keluarkan metadata/SEO apa pun, langsung 404.
  if (!isOjolActive()) notFound();
  const { locale } = await params;
  return getSEOMetadata({ locale: locale as Locale, path: "/ojol" });
}

export default async function OjolPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "id") as Locale;
  if (!isOjolActive()) notFound();
  // Isi halaman ini adalah harga (termasuk di gambar), jadi ikut tertutup saat harga disembunyikan.
  const pricing = await getPricing();
  if (!pricing) notFound();
  return (
    <div>
      <JsonLd
        data={breadcrumbSchema(loc, [
          { name: loc === "en" ? "Home" : "Beranda", path: "/" },
          { name: "Wedison Ojol", path: "/ojol" },
        ])}
      />
      <OjolClient programs={ojolProgramsFrom(pricing)} />
    </div>
  );
}
