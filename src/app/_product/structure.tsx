/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { ChevronDown, FileText, MapPin } from "lucide-react";
import PeekCarousel from "./peek";
import { cn } from "@/lib/utils";
import GetProductData from "../lib/product-data";
import { useLanguage } from "../lib/language-context";
import CompareStructure from "@/app/[locale]/compare/structure";
import UserManualSection from "@/components/user-manual-section";
import { useInView } from "react-intersection-observer";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { BookingTrigger } from "@/components/booking/booking-trigger";
import { LocaleLink } from "@/components/locale-link";
import { ArtDirectedImage } from "@/components/art-directed-image";
import { PricingSection } from "./pricing-section";
import { ColorPicker } from "./color-picker";
import { hasPaints } from "@/lib/product-paints";
import type { PublicPricing } from "@/lib/pricing/types";
import { PRODUCTS, isProductId } from "@/lib/products/catalog";

type Props = {
  motorType: string;
  /** Snapshot modul Pricing (server). Tanpa ini section harga tidak dirender. */
  pricing?: PublicPricing;
};

export default function ProductPageComponent({ motorType, pricing }: Props) {
  const product = GetProductData(motorType);
  // Seed dengan nilai spesifikasi asli -> SSR/no-JS menampilkan angka benar (bukan 0).
  const [counts, setCounts] = useState<(number | string)[]>(() =>
    product ? product.techSpec.map((s) => s.title) : [0, 0, 0],
  );
  const { ref, inView } = useInView({ triggerOnce: true });
  const { t, language } = useLanguage();

  // Client-only: turunkan angka numerik ke 0 (saat section masih di luar viewport) supaya
  // count-up punya titik mulai; SSR tetap membawa nilai asli untuk aksesibilitas/crawler.
  useEffect(() => {
    if (!product) return;
    setCounts(
      product.techSpec.map((s) => (typeof s.title === "number" ? 0 : s.title)),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motorType]);

  useEffect(() => {
    if (!inView || !product) return;
    const timers: ReturnType<typeof setInterval>[] = [];
    product.techSpec.forEach((s, i) => {
      const target = s.title;
      if (typeof target !== "number") {
        setCounts((p) => p.map((v, j) => (j === i ? target : v)));
        return;
      }
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setCounts((p) => p.map((v, j) => (j === i ? current : v)));
      }, 22);
      timers.push(timer);
    });
    return () => timers.forEach(clearInterval);
  }, [inView]);

  if (!product) return null;
  const meta = isProductId(motorType) ? PRODUCTS[motorType] : null;
  const techSpecs = product.techSpec
    .map((spec, index) => ({ ...spec, value: counts[index] }))
    .filter((spec) => spec.title !== "-");

  const kicker =
    language === "id" ? "Motor Listrik Wedison" : "Wedison Electric";

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="relative h-[100svh] w-full overflow-hidden">
        {/* LCP: art direction lewat <picture> (mobile/desktop dipilih browser saat parse HTML,
            bukan setelah hydration) + fetchpriority=high. */}
        <ArtDirectedImage
          desktop={product.hero.imageUrl}
          mobile={product.hero.imageUrlMobile}
          alt={product.hero.imageAlt}
          priority
          className={cn("object-cover object-center", product.hero.className)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-24 sm:pb-28">
          <div className="main-container flex flex-col items-center text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/75">
              {kicker}
            </p>
            <h1 className="mt-4 text-balance text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-8xl">
              {product.hero.title}
            </h1>
            <p className="mt-4 max-w-[46ch] text-base text-white/85 sm:text-lg">
              {product.hero.desc}
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              {/* CTA utama: buka modal booking dengan tujuan "Test Ride" sudah terisi */}
              <BookingTrigger asChild purpose="testRide" source="product-hero">
                <Button
                  size="lg"
                  className="bg-white text-foreground hover:bg-white/90"
                >
                  {t("btn.testRide.product")}
                </Button>
              </BookingTrigger>
              <Button
                asChild
                size="lg"
                className="border border-white/40 bg-white/10 text-white hover:bg-white/20"
              >
                <LocaleLink href="/showroom">
                  {/* <MapPin className="h-4 w-4" /> */}
                  {t("btn.findShowroom")}
                </LocaleLink>
              </Button>
            </div>
          </div>
        </div>
        <ChevronDown className="absolute bottom-8 left-1/2 h-6 w-6 -translate-x-1/2 animate-float text-white/70" />
      </section>

      {/* ============ STICKY SUB-NAV ============ */}
      <div className="nav-sticky sticky z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="main-container flex items-center justify-between gap-4 py-3">
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            {product.hero.title}
          </span>
          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <LocaleLink href="/showroom">{t("btn.findShowroom")}</LocaleLink>
            </Button>
            <BookingTrigger asChild purpose="testRide" source="product-subnav">
              <Button size="sm">{t("btn.testRide.short")}</Button>
            </BookingTrigger>
          </div>
        </div>
      </div>

      {/* ============ TECH SPEC (mono counters) ============ */}
      <section ref={ref} className="main-container py-16 sm:py-24">
        <Stagger
          className={cn(
            "grid grid-cols-1 gap-10 sm:gap-6",
            techSpecs.length === 2 && "sm:grid-cols-2",
            techSpecs.length === 3 && "sm:grid-cols-3",
          )}
        >
          {techSpecs.map((s, i) => (
            <StaggerItem
              key={i}
              className={cn(
                "flex flex-col items-center text-center",
                techSpecs.length > 1 && "sm:items-start sm:text-left",
                i > 0 && "sm:border-l sm:border-border sm:pl-6",
              )}
            >
              <div className="flex items-end gap-1">
                <span className="font-mono text-6xl font-semibold leading-none tracking-tight text-foreground sm:text-7xl">
                  {s.value}
                </span>
                {s.unit && (
                  <span className="mb-1 font-mono text-xl font-medium text-primary sm:text-2xl">
                    {s.unit}
                  </span>
                )}
              </div>
              <div className="mt-3 text-base font-medium text-muted-foreground">
                {s.desc}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ============ PILIHAN WARNA ============ */}
      {isProductId(motorType) && hasPaints(motorType) && <ColorPicker model={motorType} />}

      {/* ============ HARGA & SKEMA (modul Pricing) ============ */}
      {pricing && isProductId(motorType) && <PricingSection model={motorType} pricing={pricing} />}

      {/* ============ PRODUCT OVERVIEW ============ */}
      {/* Bees Pro's 1920×706 photo is 1.36× wider than its 2:1 desktop cover box. */}
      <FeatureBlock
        image={product.productOverview.imageUrl}
        imageMobile={product.productOverview.imageUrlMobile}
        imageClass={product.productOverview.className}
        imageSizes={
          motorType === "bees-pro"
            ? "(min-width: 1280px) 1610px, (min-width: 1024px) calc(136vw - 131px), (min-width: 640px) calc(136vw - 87px), calc(100vw - 40px)"
            : undefined
        }
        alt={product.productOverview.imageAlt}
        title={product.productOverview.title}
        desc={product.productOverview.desc}
      />

      {/* ============ PRODUCT HIGHLIGHT ============ */}
      <div className="py-8 sm:py-12">
        <PeekCarousel
          data={product.productHighlight}
          for={motorType}
          perView={1.35}
        />
      </div>

      {/* ============ SUPERCHARGE OVERVIEW ============ */}
      {product.chargingOverview && (
        <FeatureBlock
          image={product.chargingOverview.imageUrl}
          imageMobile={product.chargingOverview.imageUrlMobile}
          imageClass={product.chargingOverview.className}
          alt={product.chargingOverview.imageAlt}
          title={product.chargingOverview.title}
          desc={product.chargingOverview.desc}
        />
      )}

      {/* ============ SUPERCHARGE HIGHLIGHT ============ */}
      {product.chargingHighlight && (
        <div className="py-8 sm:py-12">
          <PeekCarousel
            data={product.chargingHighlight}
            for="supercharge"
            perView={1.35}
          />
        </div>
      )}

      {/* ============ COMPARISON ============ */}
      <CompareStructure embedded initialColumns={[motorType]} />

      {/* ============ BROSUR (sekunder, sengaja kalem) ============ */}
      <BrochureStrip />

      {/* ============ USER MANUAL (hanya model yang PDF-nya sudah ada) ============ */}
      {meta?.manual && (
        <UserManualSection
          variant="single"
          motorType={motorType as "bees" | "athena" | "victory" | "edpower"}
        />
      )}
    </div>
  );
}

function FeatureBlock({
  image,
  imageMobile,
  imageClass,
  imageSizes = "(max-width: 1280px) 100vw, 1200px",
  alt,
  title,
  desc,
}: {
  image: string;
  imageMobile?: string;
  imageClass?: string;
  imageSizes?: string;
  alt: string;
  title: string;
  desc: any;
}) {
  return (
    <section className="main-container py-16 sm:py-24">
      <Reveal
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl sm:aspect-[16/8]"
        y={0}
      >
        <ArtDirectedImage
          desktop={image}
          mobile={imageMobile}
          alt={alt}
          sizes={imageSizes}
          className={cn("object-cover object-center", imageClass)}
        />
      </Reveal>
      <Reveal className="mt-8 max-w-3xl" y={28} amount={0.4}>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h2>
        <div className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {desc}
        </div>
      </Reveal>
    </section>
  );
}

/**
 * Satu brosur untuk seluruh model (berisi semua model + SuperCharge + garansi), dipakai di
 * semua halaman produk. Sengaja strip tipis (bukan section penuh) supaya tidak bersaing dengan
 * konten utama; letaknya di dekat Buku Panduan karena sama-sama dokumen.
 * Versi web dikompres dari file cetak (gambar di-resample, teks/vektor utuh). Saat brosur
 * diganti: pakai nama file baru agar cache browser/CDN tidak menyajikan versi lama, lalu
 * perbarui ukurannya di sini.
 */
const BROCHURE = { href: "/brochure/wedison-brochure.pdf", sizeMb: 4.4 };

function BrochureStrip() {
  const { t, language } = useLanguage();
  const size = `PDF · ${BROCHURE.sizeMb.toLocaleString(language === "en" ? "en-US" : "id-ID")} MB`;
  return (
    <section className="main-container py-6 sm:py-8">
      <Reveal
        className="flex flex-col gap-4 rounded-xl border border-border bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        y={16}
      >
        <div className="flex items-start gap-3">
          <FileText
            className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground"
            aria-hidden
          />
          <div>
            <h2 className="flex flex-wrap items-baseline gap-x-2 text-base font-semibold tracking-tight text-foreground">
              {t("product.brochure.title")}
              <span className="font-mono text-[11px] font-normal tracking-wide text-muted-foreground">
                {size}
              </span>
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("product.brochure.desc")}
            </p>
          </div>
        </div>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="self-start sm:self-auto"
        >
          <a
            href={BROCHURE.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("btn.see.brochure")}
          </a>
        </Button>
      </Reveal>
    </section>
  );
}
