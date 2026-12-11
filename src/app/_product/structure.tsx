/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronDown, FileText } from "lucide-react";
import PeekCarousel from "./peek";
import { cn } from "@/lib/utils";
import GetProductData from "../lib/product-data";
import { useLanguage } from "../lib/language-context";
import CompareStructure from "@/app/[locale]/compare/structure";
import UserManualSection from "@/components/user-manual-section";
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
  const { t, language } = useLanguage();

  if (!product) return null;
  const meta = isProductId(motorType) ? PRODUCTS[motorType] : null;
  // Angka spesifikasi ditampilkan statis (tanpa animasi count-up).
  const techSpecs = product.techSpec.filter((spec) => spec.title !== "-");

  const splitHero = product.hero.split;
  const kicker =
    language === "id" ? "Motor Listrik Wedison" : "Wedison Electric";

  return (
    <div>
      {/* ============ HERO ============ */}
      <section
        className={cn(
          "relative w-full overflow-hidden",
          splitHero ? "bg-[#f5f3ed]" : "h-[100svh]",
        )}
        data-nav-tone={splitHero ? "light" : undefined}
      >
        <div
          className={splitHero
            ? "main-container grid gap-7 pb-12 pt-20 sm:gap-9 sm:pb-16 lg:min-h-[min(820px,100svh)] lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-10 lg:py-24"
            : "contents"}
        >
          <div
            className={splitHero
              ? "relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted sm:aspect-[3/2] lg:order-last lg:aspect-[5/4] lg:rounded-3xl"
              : "contents"}
          >
            <ArtDirectedImage
              desktop={product.hero.imageUrl}
              mobile={product.hero.imageUrlMobile}
              alt={product.hero.imageAlt}
              priority
              sizes={splitHero ? "(min-width: 1280px) 700px, (min-width: 1024px) 55vw, calc(100vw - 40px)" : undefined}
              className={cn("object-cover object-center", product.hero.className)}
            />
            {!splitHero && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
            )}
          </div>
          <div
            className={splitHero
              ? "flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left"
              : "main-container absolute inset-x-0 bottom-24 flex flex-col items-center text-center sm:bottom-28"}
          >
            <p className={cn("font-mono text-xs uppercase tracking-[0.22em]", splitHero ? "text-primary" : "text-white/75")}>
              {kicker}
            </p>
            <h1 className={cn(
              "text-balance font-extrabold leading-[1.02] tracking-tight",
              splitHero ? "mt-2 text-5xl text-foreground sm:text-6xl xl:text-[5.25rem]" : "mt-4 text-5xl text-white sm:text-7xl lg:text-8xl",
            )}>
              {product.hero.title}
            </h1>
            <p className={cn(
              "max-w-[46ch] text-base sm:text-lg",
              splitHero ? "mt-3 text-muted-foreground" : "mt-4 text-white/85",
            )}>
              {product.hero.desc}
            </p>
            <div className={splitHero
              ? "mt-6 flex w-full flex-wrap justify-center gap-2.5 lg:justify-start"
              : "mt-8 flex flex-col items-center gap-3 sm:flex-row"}
            >
              <BookingTrigger asChild purpose="testRide" source="product-hero">
                <Button
                  size="lg"
                  className={splitHero ? undefined : "bg-white text-foreground hover:bg-white/90"}
                >
                  {t("btn.testRide.product")}
                </Button>
              </BookingTrigger>
              <Button
                asChild
                size="lg"
                variant={splitHero ? "outline" : "default"}
                className={splitHero
                  ? "border-foreground/20 bg-transparent hover:bg-white/70"
                  : "border border-white/40 bg-white/10 text-white hover:bg-white/20"}
              >
                <LocaleLink href="/showroom">{t("btn.findShowroom")}</LocaleLink>
              </Button>
            </div>
          </div>
        </div>
        {!splitHero && (
          <ChevronDown className="absolute bottom-8 left-1/2 h-6 w-6 -translate-x-1/2 animate-float text-white/70" />
        )}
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

      {/* ============ TECH SPEC (angka statis) ============ */}
      <section className="main-container py-16 sm:py-24">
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
                  {s.title}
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
