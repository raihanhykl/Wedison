import { getSEOMetadata } from "@/app/lib/seo1";
import { getArticles } from "@/lib/cms/api";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, itemListSchema } from "@/lib/seo/schema";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { articlePath } from "@/lib/articles/paths";
import type { Locale } from "@/app/lib/locale";
import { ArticleCard } from "./article-card";

// Indeks artikel CMS. Sebelumnya artikel menjadi satu section di Media Center.
// Data di-cache ISR dengan tag "articles" (disegarkan webhook admin), sama seperti halaman detail.
// API publik membatasi 50 artikel per permintaan, jadi semua halaman API diambil berurutan
// (maks. 4 halaman = 200 artikel). Paginasi di UI baru perlu bila jumlahnya mendekati itu.
const PAGE_SIZE = 50;
const MAX_PAGES = 4;

async function allArticles(locale: Locale) {
  const first = await getArticles({ locale, page: 1, limit: PAGE_SIZE });
  const pages = Math.min(first.meta.totalPages || 1, MAX_PAGES);
  const rest = await Promise.all(
    Array.from({ length: pages - 1 }, (_, i) => getArticles({ locale, page: i + 2, limit: PAGE_SIZE })),
  );
  return [first, ...rest].flatMap((r) => r.items);
}

const COPY = {
  id: {
    kicker: "Artikel Wedison",
    title: "Artikel",
    desc: "Panduan, tips, dan wawasan seputar motor listrik, SuperCharge, dan cara berkendara yang lebih hemat.",
    empty: "Belum ada artikel. Kunjungi lagi dalam waktu dekat.",
    listHeading: "Semua artikel",
    home: "Beranda",
    list: "Artikel Wedison",
  },
  en: {
    kicker: "Wedison Articles",
    title: "Articles",
    desc: "Guides, tips, and insights on electric motorcycles, SuperCharge, and more affordable everyday riding.",
    empty: "No articles yet. Check back soon.",
    listHeading: "All articles",
    home: "Home",
    list: "Wedison articles",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getSEOMetadata({ locale: locale as Locale, path: "/articles" });
}

export default async function ArticlesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "id") as Locale;
  const c = COPY[loc];
  const items = await allArticles(loc);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(loc, [
            { name: c.home, path: "/" },
            { name: c.title, path: "/articles" },
          ]),
          itemListSchema(loc, c.list, items.map((a) => ({ name: a.title, path: articlePath(a.slug) }))),
        ]}
      />

      <section className="border-b border-border bg-muted/40">
        <div className="main-container pb-12 pt-28 sm:pb-16 sm:pt-36">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.kicker}</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{c.title}</h1>
            <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{c.desc}</p>
          </Reveal>
        </div>
      </section>

      <section className="main-container py-12 sm:py-16" aria-labelledby="articles-list-heading">
        {/* Judul halaman sudah ada di h1; h2 ini menjaga hierarki h1 > h2 > h3 (kartu) untuk
            crawler dan pembaca layar, termasuk saat daftar kosong. */}
        <h2 id="articles-list-heading" className="sr-only">
          {c.listHeading}
        </h2>
        {items.length > 0 ? (
          <Stagger className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (
              <StaggerItem key={a.id} className="rounded-xl">
                <ArticleCard article={a} locale={loc} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <p className="py-16 text-center text-muted-foreground">{c.empty}</p>
        )}
      </section>
    </>
  );
}
