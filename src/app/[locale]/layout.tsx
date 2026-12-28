import { fontVariables } from "@/app/fonts";
import "@/app/globals.css";
import { LazyMotionProvider } from "@/components/motion/lazy-motion-provider";
import { LanguageProvider } from "@/app/lib/language-context";
import { withoutHiddenOjolCopy } from "@/lib/ojol/config";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import { BookingProvider } from "@/components/booking/booking-provider";
import { ShowroomsProvider } from "@/components/showrooms/showrooms-context";
import { arePricesVisible, getShowrooms } from "@/lib/cms/api";
import { withPricingCopy } from "@/lib/pricing/visibility";
import { notFound } from "next/navigation";
import { LOCALES, isLocale } from "@/app/lib/locale";
import { ConsentModeDefault, GoogleTagManager } from "@/components/gtm";
import CookieConsent from "@/components/cookie-consent";
import { CekatChat } from "@/components/chatbot/cekat-chat";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema, webSiteSchema } from "@/lib/seo/schema";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  // Next 15: params adalah Promise -> wajib di-await.
  const { locale } = await params;
  if (!isLocale(locale)) notFound(); // notFound() -> never, locale ter-narrow ke Locale

  // Muat kamus locale AKTIF di server (import dinamis) -> modul kamus locale lain
  // TIDAK pernah ikut ke client. Kamus dikirim sebagai prop lewat RSC (data + sedikit
  // elemen JSX statis) dan tetap ter-render ke HTML untuk SEO/no-JS.
  // Kunci kamus ojol dibuang selama program disembunyikan (lib/ojol/config.ts).
  // Teks berharga dibuang/diganti selama harga disembunyikan dari admin (lib/pricing/visibility.ts).
  const dictionary = withPricingCopy(
    withoutHiddenOjolCopy(
      locale === "en"
        ? (await import("@/app/lib/dictionaries/en")).en
        : (await import("@/app/lib/dictionaries/id")).id,
    ),
    await arePricesVisible(),
  );
  // Data showroom dari admin (ISR + tag "showrooms"; backend mati -> snapshot) untuk form booking,
  // halaman Showroom, dan Kontak.
  const showrooms = await getShowrooms();

  return (
    <html lang={locale}>
      <body className={`${fontVariables} antialiased`}>
        <ConsentModeDefault />
        {/* Identitas situs untuk mesin pencari & asisten AI (Organization + WebSite). Schema
            per-halaman (Product, FAQPage, BreadcrumbList, dst.) ditambahkan di page.tsx masing-masing. */}
        <JsonLd data={[organizationSchema(locale), webSiteSchema(locale)]} />
        {/* Tanpa JS/observer, konten yang dibungkus <Reveal>/<StaggerItem> harus tetap terlihat
            (motion menulis opacity:0 ke HTML SSR). noscript ini memaksa visible saat scripting mati. */}
        <noscript>
          <style>{`.reveal-init{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {/* locale dari URL = sumber kebenaran bahasa (bukan localStorage lagi) */}
        <LanguageProvider locale={locale} dictionary={dictionary}>
          {/* Satu modal booking (Test Ride / Book a Visit) untuk seluruh situs;
              tombol di navbar, landing, dan kartu showroom membukanya lewat useBooking(). */}
          <ShowroomsProvider showrooms={showrooms}>
            <BookingProvider>
              <Navbar />
              <LazyMotionProvider>
                {/* Landmark <main> tunggal untuk seluruh halaman publik (target skip-link navbar).
                    Halaman TIDAK boleh merender <main> sendiri (nested main = HTML invalid). */}
                <main id="konten" tabIndex={-1}>
                  {children}
                </main>
              </LazyMotionProvider>
              <Footer />
            </BookingProvider>
          </ShowroomsProvider>
          <CookieConsent />
        </LanguageProvider>
        <Toaster
          toastOptions={{
            classNames: {
              description: "!text-gray-500",
            },
          }}
        />
        <GoogleTagManager />
        {/* Chatbot AI Cekat: hanya situs publik (admin tidak memakai layout ini). */}
        <CekatChat />
      </body>
    </html>
  );
}
