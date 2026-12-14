// Katalog warna cat per model — sumber tunggal untuk color picker halaman produk dan
// JSON-LD (`Product.color`). Data murni (tanpa React), aman diimpor dari server maupun client.
//
// Aset: public/paints/<model>-<warna>-<finish>.webp — cutout transparan dengan framing yang
// SAMA untuk semua warna dalam satu model (posisi & skala motor identik). Itu yang membuat
// transisi "sapuan cat" di picker rapi; aset baru wajib mengikuti framing yang sama.
//
// `hex` hanya untuk swatch (diambil dari piksel dominan bodi di gambar), bukan token tema.
import type { ProductId } from "@/lib/pricing/types";

export type PaintFinish = "glossy" | "matte";

export type Paint = {
  /** Slug stabil, dipakai di URL (?color=) dan analytics. Jangan diubah setelah rilis. */
  slug: string;
  name: { id: string; en: string };
  hex: string;
  finish: PaintFinish;
  src: string;
};

export type PaintConfiguration = {
  slug: string;
  name: { id: string; en: string };
  images: Readonly<Record<string, string>>;
};

export type ModelPaints = {
  /** Rasio intrinsik gambar (lebar / tinggi); seragam untuk semua warna satu model. */
  aspectRatio: number;
  /** Urutan = urutan swatch; elemen pertama jadi warna default. */
  paints: readonly Paint[];
  configurations?: readonly PaintConfiguration[];
};

const paint = (model: ProductId, slug: string, id: string, en: string, hex: string, finish: PaintFinish = "glossy", file = slug): Paint => ({
  slug,
  name: { id, en },
  hex,
  finish,
  src: `/paints/${model}-${file}-${finish}.webp`,
});

const tankPaintImage = (color: string, type: "passenger" | "basket") =>
  `/paints/tank-${color}-${type}-glossy.webp?v=3`;

// Model tanpa entri tidak menampilkan color picker atau warna di JSON-LD.
export const PRODUCT_PAINTS: Partial<Record<ProductId, ModelPaints>> = {
  athena: {
    aspectRatio: 1100 / 924,
    paints: [
      paint("athena", "green", "Hijau", "Green", "#7a8058"),
      paint("athena", "yellow", "Kuning", "Yellow", "#fbd003"),
      paint("athena", "pink", "Pink", "Pink", "#f98ab5"),
      paint("athena", "white", "Putih", "White", "#eceef1"),
      paint("athena", "black", "Hitam", "Black", "#18191b"),
    ],
  },
  bees: {
    aspectRatio: 1100 / 1005,
    paints: [
      paint("bees", "red", "Merah", "Red", "#b5020a"),
      paint("bees", "white", "Putih", "White", "#f1f1f1"),
      paint("bees", "grey", "Abu-abu", "Grey", "#67686c"),
      paint("bees", "black", "Hitam", "Black", "#19191a"),
    ],
  },
  "bees-pro": {
    aspectRatio: 1100 / 1019,
    paints: [
      paint("bees-pro", "grey", "Abu-abu", "Grey", "#77787a"),
      paint("bees-pro", "black", "Hitam", "Black", "#19191a"),
    ],
  },
  edpower: {
    aspectRatio: 1100 / 924,
    paints: [
      paint("edpower", "navy", "Biru Navy", "Navy Blue", "#031a49"),
      paint("edpower", "red", "Merah", "Red", "#ab0209"),
      paint("edpower", "white", "Putih", "White", "#eeeff0"),
      paint("edpower", "grey", "Abu-abu", "Grey", "#4a4f57"),
      paint("edpower", "black", "Hitam", "Black", "#161616"),
    ],
  },
  tank: {
    aspectRatio: 1200 / 800,
    paints: [
      paint("tank", "green", "Hijau", "Green", "#75774c"),
      paint("tank", "navy", "Biru Navy", "Navy Blue", "#031a49"),
      paint("tank", "black", "Hitam", "Black", "#17181b"),
      paint("tank", "grey", "Abu-abu", "Grey", "#606872"),
    ].map((color) => ({ ...color, src: tankPaintImage(color.slug, "passenger") })),
    configurations: [
      { slug: "passenger", name: { id: "Passenger Seat", en: "Passenger Seat" }, images: {} },
      {
        slug: "basket",
        name: { id: "Rak Keranjang", en: "Cargo Rack" },
        images: {
          green: tankPaintImage("green", "basket"),
          navy: tankPaintImage("navy", "basket"),
          black: tankPaintImage("black", "basket"),
          grey: tankPaintImage("grey", "basket"),
        },
      },
    ],
  },
  victory: {
    aspectRatio: 1100 / 1042,
    paints: [
      paint("victory", "red", "Merah", "Red", "#bc0105"),
      paint("victory", "silver", "Silver", "Silver", "#aeb0b3"),
      paint("victory", "white", "Putih", "White", "#eceef0"),
      paint("victory", "black", "Hitam", "Black", "#121314"),
      // Nama sama dengan hitam glossy; pembedanya label finish (Glossy/Doff) di picker.
      paint("victory", "black-matte", "Hitam", "Black", "#2e2e2f", "matte", "black"),
    ],
  },
};

const NO_PAINTS: ModelPaints = { aspectRatio: 1, paints: [] };

export function paintsFor(model: ProductId): ModelPaints {
  return PRODUCT_PAINTS[model] ?? NO_PAINTS;
}

/** Color picker baru bermakna bila ada minimal dua warna. */
export function hasPaints(model: ProductId): boolean {
  return paintsFor(model).paints.length >= 2;
}

/** Nama warna untuk JSON-LD `Product.color`; finish doff disebut agar tiap nama unik. */
export function paintNames(model: ProductId, locale: "id" | "en"): string[] {
  return paintsFor(model).paints.map((p) => {
    const name = p.name[locale];
    if (p.finish !== "matte") return name;
    return locale === "en" ? `Matte ${name}` : `${name} Doff`;
  });
}
