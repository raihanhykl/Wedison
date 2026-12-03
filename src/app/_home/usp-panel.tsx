"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "../lib/language-context";
import s from "./usp-panel.module.css";

/**
 * USP Wedison "15 95 50 8" sebagai panel instrumen: angka besar bergulir seperti odometer,
 * lalu tiap instrumen kecil memperagakan maknanya (timer 15 menit, sel baterai 15%->95%,
 * permukaan air ke tanda 50 cm, 8 tahun menyala satu per satu).
 * Konten default = keadaan akhir (SSR/tanpa JS/reduced motion tetap utuh). Lihat CSS module.
 */

type Lang = "id" | "en";
type Key = "charge" | "power" | "water" | "battery";
type State = "armed" | "on" | undefined;

const ITEMS: { key: Key; value: string; note: 1 | 2 | 3 }[] = [
  { key: "charge", value: "15", note: 1 },
  { key: "power", value: "95", note: 1 },
  { key: "water", value: "50", note: 2 },
  { key: "battery", value: "8", note: 3 },
];

const COPY: Record<
  Lang,
  {
    title: string;
    lead: string;
    unit: Record<Key, string>;
    sr: Record<Key, string>;
    label: Record<Key, string>;
    desc: Record<Key, string>;
    notes: [string, string, string];
    notesLabel: string;
  }
> = {
  id: {
    title: "Empat angka yang membuat hari Anda lebih ringan.",
    lead: "Cepat diisi, siap menghadapi hujan, dan awet bertahun-tahun. Begitulah Wedison menemani perjalanan Anda setiap hari.",
    unit: { charge: "menit", power: "%", water: "cm", battery: "+ tahun" },
    sr: { charge: "15 menit", power: "95 persen", water: "50 sentimeter", battery: "lebih dari 8 tahun" },
    label: {
      charge: "SuperCharge 15 menit",
      power: "Daya terisi hingga 95%",
      water: "Tahan genangan 50 cm",
      battery: "Baterai awet 8+ tahun",
    },
    desc: {
      charge: "Singgah sebentar di stasiun SuperCharge, habiskan kopi Anda, lalu lanjutkan perjalanan.",
      power: "Dari 15% ke 95% dalam 15 menit. Cukup untuk kembali menjalani hari Anda.",
      water: "Hujan deras dan genangan di jalan tidak perlu lagi membuat Anda cemas.",
      battery: "Baterai dirancang untuk menemani Anda bertahun-tahun, jadi Anda bisa berkendara dengan tenang.",
    },
    notesLabel: "Catatan",
    notes: [
      "Di stasiun SuperCharge, untuk model yang mendukung; dapat bervariasi tergantung kondisi baterai dan suhu.",
      "Hasil uji internal Wedison; hindari melintasi banjir.",
      "Estimasi pemakaian normal, bukan masa garansi.",
    ],
  },
  en: {
    title: "Four numbers that make every day a little easier.",
    lead: "Quick to charge, ready for the rain, and built to last for years. This is how Wedison keeps up with your day.",
    unit: { charge: "min", power: "%", water: "cm", battery: "+ years" },
    sr: { charge: "15 minutes", power: "95 percent", water: "50 centimetres", battery: "more than 8 years" },
    label: {
      charge: "15-minute SuperCharge",
      power: "Charged up to 95%",
      water: "Wades through 50 cm",
      battery: "8+ years of battery life",
    },
    desc: {
      charge: "Stop by a SuperCharge station, finish your coffee, and you're back on the road.",
      power: "From 15% to 95% in 15 minutes. Plenty to get on with your day.",
      water: "Heavy rain and standing water on the road are nothing to worry about.",
      battery: "Built to stay with you for years, so you can ride with peace of mind.",
    },
    notesLabel: "Notes",
    notes: [
      "At SuperCharge stations, for supported models; may vary with battery condition and temperature.",
      "Wedison internal testing; avoid riding through floods.",
      "Estimate under normal use, not the warranty period.",
    ],
  },
};

const DIGITS = Array.from({ length: 20 }, (_, i) => i % 10);

function Odometer({ value }: { value: string }) {
  return (
    <span aria-hidden className="inline-flex">
      {value.split("").map((ch, k) => (
        <span key={k} className={s.digit}>
          <span className={s.digitSizer}>{ch}</span>
          <span
            className={s.strip}
            style={{ "--to": 10 + Number(ch), "--k": k } as React.CSSProperties}
          >
            {DIGITS.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

/* ---------------- Instrumen (SVG, warna lewat token) ---------------- */

function Dial() {
  // 15 dari 60 menit: busur seperempat + jarum ke arah jam 3.
  return (
    <svg viewBox="0 0 48 48" className={s.instrument} aria-hidden>
      <circle cx="24" cy="24" r="20" fill="none" className="stroke-foreground/20" strokeWidth="1" />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="24"
          y1="6.5"
          x2="24"
          y2={i % 3 === 0 ? 10 : 8.5}
          className="stroke-foreground/35"
          strokeWidth="1"
          transform={`rotate(${i * 30} 24 24)`}
        />
      ))}
      <circle
        cx="24"
        cy="24"
        r="20"
        fill="none"
        pathLength={60}
        transform="rotate(-90 24 24)"
        strokeWidth="3"
        strokeLinecap="butt"
        className={cn(s.dialArc, "stroke-primary")}
      />
      <line x1="24" y1="24" x2="24" y2="11" strokeWidth="2" strokeLinecap="round" className={cn(s.dialHand, "stroke-foreground")} />
      <circle cx="24" cy="24" r="2.5" className="fill-foreground" />
    </svg>
  );
}

function BatteryCells() {
  // 20 sel @5%: 3 sel pertama = titik awal 15%, menyala sampai sel ke-19 = 95%.
  const W = 3.8;
  const G = 1.9;
  return (
    <svg viewBox="0 0 132 48" className={s.instrument} aria-hidden>
      <rect x="1" y="10" width="121" height="28" rx="5" fill="none" className="stroke-foreground/35" strokeWidth="1" />
      <rect x="123.5" y="18" width="4" height="12" rx="1.5" className="fill-foreground/35" />
      {Array.from({ length: 20 }, (_, i) => (
        <rect
          key={i}
          x={5 + i * (W + G)}
          y="14"
          width={W}
          height="20"
          rx="0.8"
          className={s.cell}
          data-lit={i < 19 ? "" : undefined}
          data-base={i < 3 ? "" : undefined}
          style={{ "--k": Math.max(0, i - 3) } as React.CSSProperties}
        />
      ))}
      <text x="1" y="47" className="fill-muted-foreground font-mono" fontSize="7">15%</text>
      <text x="122" y="47" textAnchor="end" className="fill-primary font-mono" fontSize="7">95%</text>
    </svg>
  );
}

function WaterGauge() {
  // Bak ukur 0–60 cm; permukaan air naik ke tanda 50.
  const top = 4;
  const bottom = 44;
  const y50 = bottom - (bottom - top) * (50 / 60);
  return (
    <svg viewBox="0 0 132 48" className={s.instrument} aria-hidden>
      <defs>
        <clipPath id="usp-tank">
          <rect x="30" y={top} width="100" height={bottom - top} rx="3" />
        </clipPath>
      </defs>
      {/* skala */}
      {Array.from({ length: 7 }, (_, i) => {
        const y = bottom - ((bottom - top) * i) / 6;
        return (
          <line key={i} x1={i % 5 === 0 ? 18 : 21} x2="25" y1={y} y2={y} className="stroke-foreground/35" strokeWidth="1" />
        );
      })}
      <text x="15" y={y50 + 2.5} textAnchor="end" className="fill-primary font-mono" fontSize="7">50</text>
      <text x="15" y={bottom + 2.5} textAnchor="end" className="fill-muted-foreground font-mono" fontSize="7">0</text>
      <g clipPath="url(#usp-tank)">
        <g className={s.water}>
          <path
            d={`M30 ${y50} q6.25 -2.6 12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 V${bottom} H30 Z`}
            className="fill-primary/15"
          />
          <path
            d={`M30 ${y50} q6.25 -2.6 12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0`}
            fill="none"
            strokeWidth="1.5"
            className="stroke-primary"
          />
        </g>
      </g>
      <rect x="30" y={top} width="100" height={bottom - top} rx="3" fill="none" className="stroke-foreground/35" strokeWidth="1" />
      <line x1="26" x2="130" y1={y50} y2={y50} strokeDasharray="2 3" strokeWidth="1" className="stroke-foreground/55" />
    </svg>
  );
}

function YearBars() {
  // 8 tahun menyala satu per satu; 3 bar putus-putus memudar = "+".
  const W = 8;
  const G = 4.5;
  return (
    <svg viewBox="0 0 132 48" className={s.instrument} aria-hidden>
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x={1 + i * (W + G)}
          y="8"
          width={W}
          height="28"
          rx="1.5"
          className={s.year}
          data-lit=""
          style={{ "--k": i } as React.CSSProperties}
        />
      ))}
      {[0.55, 0.35, 0.18].map((o, j) => (
        <rect
          key={j}
          x={1 + (8 + j) * (W + G) + 0.5}
          y="8.5"
          width={W - 1}
          height="27"
          rx="1.5"
          fill="none"
          strokeWidth="1"
          strokeDasharray="2 2"
          className="stroke-foreground"
          opacity={o}
        />
      ))}
      <text x={1 + W / 2} y="46" textAnchor="middle" className="fill-muted-foreground font-mono" fontSize="7">1</text>
      <text x={1 + 7 * (W + G) + W / 2} y="46" textAnchor="middle" className="fill-primary font-mono" fontSize="7">8</text>
    </svg>
  );
}

const INSTRUMENT: Record<Key, () => React.JSX.Element> = {
  charge: Dial,
  power: BatteryCells,
  water: WaterGauge,
  battery: YearBars,
};

/* ---------------- Section ---------------- */

export default function UspPanel() {
  const { language } = useLanguage();
  const c = COPY[language === "en" ? "en" : "id"];
  const listRef = React.useRef<HTMLOListElement>(null);
  const [states, setStates] = React.useState<State[]>([]);

  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Sudah terlihat saat halaman dibuka -> biarkan tampil final, jangan "mengedip" ke awal.
    const rect = list.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) return;

    const items = Array.from(list.children) as HTMLElement[];
    setStates(items.map(() => "armed"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = items.indexOf(e.target as HTMLElement);
          setStates((prev) => prev.map((st, j) => (j === i ? "on" : st)));
          io.unobserve(e.target);
        }
      },
      { threshold: 0.45, rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="usp-title"
      data-nav-tone="light"
      className={cn(s.section, "bg-background pb-6 pt-14 text-foreground sm:pb-8 sm:pt-20")}
    >
      <div className="main-container">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2
            id="usp-title"
            className="max-w-[24ch] font-display text-2xl font-bold leading-[1.15] tracking-tight text-balance sm:text-3xl lg:col-span-7 lg:text-[2.25rem]"
          >
            {c.title}
          </h2>
          <p className="max-w-[46ch] text-base leading-relaxed text-muted-foreground text-pretty lg:col-span-4 lg:col-start-9">
            {c.lead}
          </p>
        </div>

        <ol
          ref={listRef}
          className="mt-10 grid grid-cols-1 gap-y-8 sm:mt-12 md:grid-cols-2 md:gap-y-12 lg:grid-cols-4"
        >
          {ITEMS.map((it, i) => {
            const Instrument = INSTRUMENT[it.key];
            return (
              <li
                key={it.key}
                className={cn(s.item, "md:pr-8")}
                data-state={states[i]}
                style={{ "--d": `${i * 130}ms` } as React.CSSProperties}
              >
                <div className={s.rule} aria-hidden>
                  <span className={s.majorTick} />
                </div>

                <div className="mt-4 flex items-end justify-between gap-4 md:block">
                  <p className="flex items-start gap-1.5 font-display font-bold text-foreground">
                    <span className={s.number}>
                      <Odometer value={it.value} />
                      <span className="sr-only">{c.sr[it.key]}</span>
                    </span>
                    <span
                      aria-hidden
                      className="mt-[0.35em] whitespace-nowrap text-sm font-semibold tracking-normal text-primary sm:text-base"
                    >
                      {c.unit[it.key]}
                    </span>
                  </p>
                  <div className="shrink-0 pb-1 md:mt-4 md:pb-0">
                    <Instrument />
                  </div>
                </div>

                <div className={cn(s.copy, "mt-4 md:mt-5")}>
                  <h3 className="font-display text-base font-semibold tracking-tight sm:text-lg">
                    {c.label[it.key]}
                    <sup className="ml-0.5 text-xs font-medium text-primary">{it.note}</sup>
                  </h3>
                  <p className="mt-1.5 max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">
                    {c.desc[it.key]}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Satu paragraf ringkas: cukup untuk kejujuran klaim tanpa menambah tinggi section. */}
        <p className="mt-8 text-pretty text-[11px] leading-relaxed text-muted-foreground sm:mt-10 sm:text-xs">
          <span className="sr-only">{c.notesLabel}: </span>
          {c.notes.map((n, i) => (
            <React.Fragment key={i}>
              {i > 0 && " "}
              <sup className="mr-0.5 text-primary">{i + 1}</sup>
              {n}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
