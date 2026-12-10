"use client";

import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ArtDirectedImage } from "@/components/art-directed-image";
import { cn } from "@/lib/utils";

export interface carouselData {
  image: string;
  imageMobile?: string;
  alt: string;
  className?: string;
  title: string;
  desc: ReactNode;
}

interface PeekCarouselProps {
  /** Penanda konteks (model / "supercharge"); dipakai sebagai label aksesibilitas. */
  for: string;
  data: carouselData[];
}

/**
 * Deretan kartu highlight yang rata kiri dengan konten halaman, kartu berikutnya mengintip di
 * kanan. Geser lewat drag mouse/sentuh, geser dua jari di trackpad (WheelGesturesPlugin), atau
 * klik kartu yang mengintip.
 */
export default function PeekCarousel({ for: context, data }: PeekCarouselProps) {
  const [viewportRef, api] = useEmblaCarousel(
    { align: "start", containScroll: "trimSnaps", duration: 28 },
    [WheelGesturesPlugin()],
  );
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect).on("reInit", onSelect);
    return () => {
      api.off("select", onSelect).off("reInit", onSelect);
    };
  }, [api]);

  // Klik kartu lain = pindah ke kartu itu; diabaikan bila klik itu akhir dari gerakan drag.
  const onSlideClick = useCallback(
    (index: number) => {
      if (!api || index === selected) return;
      api.scrollTo(index);
    },
    [api, selected],
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label={context}
      className="w-full overflow-hidden"
    >
      <div className="main-container">
        {/* Viewport sengaja overflow-visible: kartu yang mengintip tampil sampai tepi layar. */}
        <div ref={viewportRef} className="cursor-grab select-none active:cursor-grabbing">
          <div className="-ml-4 flex touch-pan-y sm:-ml-6">
            {data.map((item, index) => (
              <div
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} / ${data.length}`}
                className="min-w-0 shrink-0 grow-0 basis-[86%] pl-4 sm:basis-[72%] sm:pl-6 lg:basis-[62%]"
                onClick={() => onSlideClick(index)}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted sm:aspect-[3/2]">
                  <ArtDirectedImage
                    desktop={item.image}
                    mobile={item.imageMobile}
                    alt={item.alt}
                    sizes="(max-width: 639px) 86vw, (max-width: 1023px) 72vw, 760px"
                    className={cn(
                      "pointer-events-none object-cover object-center",
                      item.className,
                    )}
                  />
                </div>
                <div className="mt-6 pr-2">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {item.title}
                  </h3>
                  <div className="mt-3 max-w-[56ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
