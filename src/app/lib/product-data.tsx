/* eslint-disable @typescript-eslint/no-explicit-any */
import { carouselData } from "../_product/peek";
import { useLanguage } from "./language-context";
import { PRODUCTS, PRODUCT_PHOTO_REVISIONS, isProductId, type ProductId } from "@/lib/products/catalog";

interface overview {
  imageUrl: string;
  imageUrlMobile?: string;
  imageAlt: string;
  className?: string;
  title: string;
  desc: string;
}
interface TechSpecItem {
  title: string | number;
  unit?: string;
  desc: any;
}

const HERO_PHOTO_REVISIONS: Record<ProductId, string> = {
  bees: "3",
  "bees-pro": "4",
  athena: "4",
  victory: "4",
  edpower: "3",
  tank: "3",
};

const ADDITIONAL_PRODUCT_HIGHLIGHTS: Record<ProductId, string[]> = {
  bees: ["regenerative-braking"],
  "bees-pro": ["speedometer", "regenerative-braking", "disc-brakes", "rear-suspension"],
  athena: ["regenerative-braking", "underseat-storage"],
  victory: ["speedometer", "regenerative-braking", "underseat-storage"],
  tank: ["speedometer", "regenerative-braking", "combined-brakes", "passenger-backrest"],
  edpower: ["speedometer", "regenerative-braking"],
};

const CHARGING_PHOTO_REVISIONS: Partial<Record<ProductId, Record<string, string>>> = {
  athena: { "charging-overview": "3", "charging-card1": "4" },
  victory: { "charging-card1": "5", "charging-card2": "3" },
};

interface ProductData {
  hero: {
    imageUrl: string;
    imageUrlMobile?: string;
    imageAlt: string;
    title: string;
    desc: string;
  };
  techSpec: [TechSpecItem, TechSpecItem, TechSpecItem];
  productOverview: overview;
  productHighlight: carouselData[];
  chargingOverview?: overview;
  chargingHighlight?: carouselData[];
}

export default function GetProductData(bikeType: string) {
  const { t } = useLanguage();
  // const mini: ProductData = {
  //   hero: {
  //     // imageUrl: "/edpower-hero1.webp",
  //     imageUrl: "/mini-hero1.webp",
  //     imageAlt: t("mini.productPage.hero.imageAlt"),
  //     imageUrlMobile: "/mini-heroMobile.webp",
  //     className: "object-100%_0% object-cover w-full ",
  //     title: t("mini.productPage.hero.title"),
  //     desc: t("mini.productPage.hero.description"),
  //   },
  //   techSpec: [
  //     {
  //       title: t("mini.productPage.techSpecs1.title"),
  //       unit: t("mini.productPage.techSpecs1.unit"),
  //       desc: t("mini.productPage.techSpecs1.desc"),
  //     },
  //     {
  //       title: t("mini.productPage.techSpecs2.title"),
  //       desc: t("mini.productPage.techSpecs2.desc"),
  //       unit:
  //         t("mini.productPage.techSpecs2.unit") !==
  //         "mini.productPage.techSpecs2.unit"
  //           ? t("mini.productPage.techSpecs2.unit")
  //           : "",
  //     },
  //     {
  //       title: t("mini.productPage.techSpecs3.title"),
  //       desc: t("mini.productPage.techSpecs3.desc"),
  //       unit: t("mini.productPage.techSpecs3.unit"),
  //     },
  //   ],
  //   productOverview: {
  //     imageUrl: "/mini-ProductOverview.webp",
  //     imageAlt: t("mini.productPage.productOverview.imageAlt"),
  //     className: "object-100%_0% object-cover w-full ",
  //     title: t("mini.productPage.productOverview.title"),
  //     desc: t("mini.productPage.productOverview.description"),
  //   },
  //   productHighlight: [
  //     {
  //       image: "/mini-ProductCard1.webp",
  //       alt: t("mini.productPage.productHighlight1.imageAlt"),
  //       title: t("mini.productPage.productHighlight1.title"),
  //       desc: t("mini.productPage.productHighlight1.description"),
  //     },
  //     {
  //       image: "/mini-ProductCard2.webp",
  //       className: "object-100%_0% object-cover w-full ",
  //       alt: t("mini.productPage.productHighlight2.imageAlt"),
  //       title: t("mini.productPage.productHighlight2.title"),
  //       desc: t("mini.productPage.productHighlight2.description"),
  //     },
  //     {
  //       image: "/mini-ProductCard3.webp",
  //       alt: t("mini.productPage.productHighlight3.imageAlt"),
  //       title: t("mini.productPage.productHighlight3.title"),
  //       desc: t("mini.productPage.productHighlight3.description"),
  //     },
  //   ],
  //   chargingOverview: {
  //     imageUrl: "/mini-ChargingOverview.webp",
  //     imageAlt: t("mini.productPage.chargingOverview.imageAlt"),
  //     className: "object-100%_0% object-cover w-full ",
  //     title: t("mini.productPage.chargingOverview.title"),
  //     desc: t("mini.productPage.chargingOverview.description"),
  //   },
  // };
  // const athena: ProductData = {
  //   hero: {
  //     imageUrl: "/athena-hero2.webp",
  //     imageUrlMobile: "/athena-hero2mobile.webp",
  //     imageAlt: t(`athena.productPage.hero.imageAlt`),
  //     className: "object-100%_0% object-cover w-full ",
  //     title: t(`athena.productPage.hero.title`),
  //     desc: t(`athena.productPage.hero.description`),
  //   },
  //   techSpec: [
  //     {
  //       title: t(`athena.productPage.techSpecs1.title`),
  //       unit: t(`athena.productPage.techSpecs1.unit`),
  //       desc: t(`athena.productPage.techSpecs1.desc`),
  //     },
  //     {
  //       title: t(`athena.productPage.techSpecs2.title`),
  //       unit: t(`athena.productPage.techSpecs2.unit`),
  //       desc: t(`athena.productPage.techSpecs2.desc`),
  //     },
  //     {
  //       title: t(`athena.productPage.techSpecs3.title`),
  //       unit: t(`athena.productPage.techSpecs3.unit`),
  //       desc: t(`athena.productPage.techSpecs3.desc`),
  //     },
  //   ],
  //   productOverview: {
  //     imageUrl: "/athena-overview3.webp",
  //     imageUrlMobile: "/athena-overview3.webp",
  //     // imageUrlMobile: "/athena-overviewMobile.webp",
  //     imageAlt: t(`athena.productPage.productOverview.imageAlt`),
  //     className: "object-100%_0% object-cover w-full ",
  //     title: t(`athena.productPage.productOverview.title`),
  //     desc: t(`athena.productPage.productOverview.description`),
  //   },
  //   productHighlight: [
  //     {
  //       image: "/athena-ProductCard1.webp",
  //       imageMobile: "/athena-ProductCard1.webp",
  //       alt: t(`athena.productPage.productHighlight1.imageAlt`),
  //       title: t(`athena.productPage.productHighlight1.title`),
  //       desc: t(`athena.productPage.productHighlight1.description`),
  //     },
  //     {
  //       image: "/athena-ProductCard2.webp",
  //       alt: "Edmax Hero",
  //       className: "object-100%_0% object-cover w-full ",
  //       title: t(`athena.productPage.productHighlight2.title`),
  //       desc: t(`athena.productPage.productHighlight2.description`),
  //     },
  //     {
  //       image: "/athena-productCard3.webp",
  //       alt: t(`athena.productPage.productHighlight3.imageAlt`),
  //       title: t(`athena.productPage.productHighlight3.title`),
  //       desc: t(`athena.productPage.productHighlight3.description`),
  //     },
  //   ],
  //   chargingOverview: {
  //     imageUrl: "/athena-ChargingOverview.webp",
  //     imageAlt: t(`athena.productPage.chargingOverview.imageAlt`),
  //     className: "object-100%_0% object-cover w-full ",

  //     title: t(`athena.productPage.chargingOverview.title`),
  //     desc: t(`athena.productPage.chargingOverview.description`),
  //   },
  //   chargingHighlight: [
  //     {
  //       image: "/athena-ChargingCard1.webp",
  //       alt: t(`athena.productPage.chargingHighlight1.imageAlt`),
  //       className: "object-[10%_10%] object-cover w-full",
  //       title: t(`athena.productPage.chargingHighlight1.title`),
  //       desc: t(`athena.productPage.chargingHighlight1.description`),
  //     },
  //     {
  //       image: "/athena-ChargingCard2.webp",
  //       alt: t(`athena.productPage.chargingHighlight2.imageAlt`),
  //       className: "object-[100%_40%] object-cover w-full",
  //       title: t(`athena.productPage.chargingHighlight2.title`),
  //       desc: t(`athena.productPage.chargingHighlight2.description`),
  //     },
  //   ],
  // };
  // const victory: ProductData = {
  //   hero: {
  //     imageUrl: "/victory-hero1.webp",
  //     // imageUrlMobile: "/athena-hero2mobile.webp",
  //     imageAlt: t(`victory.productPage.hero.imageAlt`),
  //     imageUrlMobile: "/victory-heroMobile.webp",
  //     className: "object-100%_0% object-cover w-full ",
  //     title: t(`victory.productPage.hero.title`),
  //     desc: t(`victory.productPage.hero.description`),
  //   },
  //   techSpec: [
  //     {
  //       title: t(`athena.productPage.techSpecs1.title`),
  //       unit: t(`athena.productPage.techSpecs1.unit`),
  //       desc: t(`athena.productPage.techSpecs1.desc`),
  //     },
  //     {
  //       title: t(`athena.productPage.techSpecs2.title`),
  //       unit: t(`athena.productPage.techSpecs2.unit`),
  //       desc: t(`athena.productPage.techSpecs2.desc`),
  //     },
  //     {
  //       title: t(`athena.productPage.techSpecs3.title`),
  //       unit: t(`athena.productPage.techSpecs3.unit`),
  //       desc: t(`athena.productPage.techSpecs3.desc`),
  //     },
  //   ],
  //   productOverview: {
  //     imageUrl: "/victory-ProductOverview.webp",
  //     // imageUrlMobile: "/athena-overview3.webp",
  //     // imageUrlMobile: "/athena-overviewMobile.webp",
  //     imageAlt: t(`victory.productPage.productOverview.imageAlt`),
  //     className: "object-100%_0% object-cover w-full ",
  //     title: t(`victory.productPage.productOverview.title`),
  //     desc: t(`victory.productPage.productOverview.description`),
  //   },
  //   productHighlight: [
  //     {
  //       image: "/victory-ProductHighlight1.webp",
  //       // imageMobile: "/athena-ProductCard1.webp",
  //       alt: t(`victory.productPage.productHighlight1.imageAlt`),
  //       title: t(`victory.productPage.productHighlight1.title`),
  //       desc: t(`victory.productPage.productHighlight1.description`),
  //     },
  //     {
  //       image: "/victory-ProductHighlight2.webp",
  //       alt: "Edmax Hero",
  //       className: "object-100%_0% object-cover w-full ",
  //       title: t(`victory.productPage.productHighlight2.title`),
  //       desc: t(`victory.productPage.productHighlight2.description`),
  //     },
  //     {
  //       image: "/victory-ProductHighlight3.webp",
  //       alt: t(`victory.productPage.productHighlight3.imageAlt`),
  //       title: t(`victory.productPage.productHighlight3.title`),
  //       desc: t(`victory.productPage.productHighlight3.description`),
  //     },
  //   ],
  //   chargingOverview: {
  //     imageUrl: "/athena-ChargingOverview.webp",
  //     imageAlt: t(`victory.productPage.chargingOverview.imageAlt`),
  //     className: "object-100%_0% object-cover w-full ",

  //     title: t(`victory.productPage.chargingOverview.title`),
  //     desc: t(`victory.productPage.chargingOverview.description`),
  //   },
  //   chargingHighlight: [
  //     {
  //       image: "/athena-ChargingCard1.webp",
  //       alt: t(`victory.productPage.chargingHighlight1.imageAlt`),
  //       className: "object-[10%_10%] object-cover w-full",
  //       title: t(`victory.productPage.chargingHighlight1.title`),
  //       desc: t(`victory.productPage.chargingHighlight1.description`),
  //     },
  //     {
  //       image: "/athena-ChargingCard2.webp",
  //       alt: t(`victory.productPage.chargingHighlight2.imageAlt`),
  //       className: "object-[100%_40%] object-cover w-full",
  //       title: t(`victory.productPage.chargingHighlight2.title`),
  //       desc: t(`victory.productPage.chargingHighlight2.description`),
  //     },
  //   ],
  // };

  const productId = isProductId(bikeType) ? bikeType : undefined;
  const revision = productId ? PRODUCT_PHOTO_REVISIONS[productId] : undefined;
  const heroRevision = productId ? HERO_PHOTO_REVISIONS[productId] : undefined;
  const chargingRevisions = productId ? CHARGING_PHOTO_REVISIONS[productId] : undefined;
  const photo = (name: string, overrideRevision?: string) => {
    const chargingRevision = chargingRevisions?.[name.replace(/-mobile$/, "")];
    const version = overrideRevision ?? chargingRevision ?? (name.startsWith("product-hero") ? heroRevision : revision);
    return `/${bikeType}/${bikeType}-${name}.webp${version ? `?v=${version}` : ""}`;
  };
  const product: ProductData = {
    hero: {
      imageUrl: photo("product-hero"),
      imageAlt: t(`${bikeType}.productPage.hero.imageAlt`),
      imageUrlMobile: photo("product-hero-mobile"),
      title: t(`${bikeType}.productPage.hero.title`),
      desc: t(`${bikeType}.productPage.hero.description`),
    },
    techSpec: [
      {
        title: t(`${bikeType}.productPage.techSpecs1.title`),
        unit: t(`${bikeType}.productPage.techSpecs1.unit`),
        desc: t(`${bikeType}.productPage.techSpecs1.desc`),
      },
      {
        title: t(`${bikeType}.productPage.techSpecs2.title`),
        desc: t(`${bikeType}.productPage.techSpecs2.desc`),
        ...(bikeType !== "bees" && {
          unit: t(`${bikeType}.productPage.techSpecs2.unit`),
        }),
      },
      {
        title: t(`${bikeType}.productPage.techSpecs3.title`),
        unit: t(`${bikeType}.productPage.techSpecs3.unit`),
        desc: t(`${bikeType}.productPage.techSpecs3.desc`),
      },
    ],
    productOverview: {
      imageUrl: photo("product-overview"),
      imageUrlMobile: photo("product-overview-mobile"),
      imageAlt: t(`${bikeType}.productPage.productOverview.imageAlt`),
      className: "object-100%_0% object-cover w-full ",
      title: t(`${bikeType}.productPage.productOverview.title`),
      desc: t(`${bikeType}.productPage.productOverview.description`),
    },
    productHighlight: [
      {
        image: photo("product-card1"),
        imageMobile: photo("product-card1-mobile"),
        alt: t(`${bikeType}.productPage.productHighlight1.imageAlt`),
        title: t(`${bikeType}.productPage.productHighlight1.title`),
        desc: t(`${bikeType}.productPage.productHighlight1.description`),
      },
      {
        image: photo("product-card2"),
        alt: t(`${bikeType}.productPage.productHighlight2.imageAlt`),
        imageMobile: photo("product-card2-mobile"),

        className: "object-100%_0% object-cover w-full ",
        title: t(`${bikeType}.productPage.productHighlight2.title`),
        desc: t(`${bikeType}.productPage.productHighlight2.description`),
      },
      {
        image: photo("product-card3"),
        imageMobile: photo("product-card3-mobile"),

        alt: t(`${bikeType}.productPage.productHighlight3.imageAlt`),
        title: t(`${bikeType}.productPage.productHighlight3.title`),
        desc: t(`${bikeType}.productPage.productHighlight3.description`),
      },
      ...(bikeType == "edpower"
        ? [
            {
              image: photo("product-card4"),
              alt: t(`${bikeType}.productPage.productHighlight4.imageAlt`),
              imageMobile: photo("product-card4-mobile"),

              className: "object-100%_0% object-cover w-full ",
              title: t(`${bikeType}.productPage.productHighlight4.title`),
              desc: t(`${bikeType}.productPage.productHighlight4.description`),
            },
          ]
        : []),
      ...(productId ? ADDITIONAL_PRODUCT_HIGHLIGHTS[productId].map((feature) => {
        const copy = `productPage.highlights.${feature}`;
        const retouched = feature === "regenerative-braking" || (productId === "tank" && feature === "speedometer");
        return {
          image: photo(`product-${feature}`, retouched ? "3" : undefined),
          alt: `${t(`${copy}.imageAlt`)} — ${PRODUCTS[productId].name}`,
          title: t(`${copy}.title`),
          desc: t(`${copy}.description`),
        };
      }) : []),
    ],
    chargingOverview: {
      imageUrl: photo("charging-overview"),
      imageUrlMobile: photo("charging-overview-mobile"),
      imageAlt: t(`${bikeType}.productPage.chargingOverview.imageAlt`),
      className: "object-100%_0% object-cover w-full ",
      title: t(`${bikeType}.productPage.chargingOverview.title`),
      desc: t(`${bikeType}.productPage.chargingOverview.description`),
    },
    // Carousel SuperCharge hanya untuk model yang mendukung SuperCharge (Bees: isi daya rumah saja).
    ...(isProductId(bikeType) && PRODUCTS[bikeType].supercharge && {
      chargingHighlight: [
        {
          image: photo("charging-card1"),
          imageMobile: photo("charging-card1-mobile"),
          alt: t(`${bikeType}.productPage.chargingHighlight1.imageAlt`),
          className: "object-center object-cover w-full",
          title: t(`${bikeType}.productPage.chargingHighlight1.title`),
          desc: t(`${bikeType}.productPage.chargingHighlight1.description`),
        },
        {
          image: photo("charging-card2"),
          imageMobile: photo("charging-card2-mobile"),

          alt: t(`${bikeType}.productPage.chargingHighlight2.imageAlt`),
          className: "object-center object-cover w-full",
          title: t(`${bikeType}.productPage.chargingHighlight2.title`),
          desc: t(`${bikeType}.productPage.chargingHighlight2.description`),
        },
      ],
    }),
  };
  // switch (bikeType) {
  //   case "mini":
  //     return mini;
  //   case "edpower":
  //     return mini;
  //   case "athena":
  //     return athena;
  //   case "victory":
  //     return victory;
  //   default:
  //     return null;
  // }
  return product;
}
