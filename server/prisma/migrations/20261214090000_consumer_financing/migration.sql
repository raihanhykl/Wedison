BEGIN;

-- CreateEnum
CREATE TYPE "FinancingPartner" AS ENUM ('WOM', 'AEON');

-- CreateTable
CREATE TABLE "ConsumerFinancing" (
    "id" TEXT NOT NULL,
    "regionId" TEXT NOT NULL,
    "partner" "FinancingPartner" NOT NULL,
    "model" "ProductModel" NOT NULL,
    "variant" "BatteryVariant" NOT NULL,
    "otrPrice" INTEGER NOT NULL,
    "tenors" INTEGER[],
    "rows" JSONB NOT NULL,
    "noteId" TEXT,
    "noteEn" TEXT,
    "termsId" TEXT,
    "termsEn" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT,
    "updatedById" TEXT,

    CONSTRAINT "ConsumerFinancing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ConsumerFinancing_regionId_partner_model_variant_key" ON "ConsumerFinancing"("regionId", "partner", "model", "variant");

-- AddForeignKey
ALTER TABLE "ConsumerFinancing" ADD CONSTRAINT "ConsumerFinancing_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "PriceRegion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Fresh databases run migrations before the main pricing seed.
-- On an existing database, keep the sales region and its settings as configured.
INSERT INTO "PriceRegion" (
  "id", "slug", "nameId", "nameEn", "priceLabelId", "priceLabelEn", "coverageId", "coverageEn",
  "salesWhatsapp", "isDefault", "sortOrder", "updatedAt"
)
SELECT 'pricing-region-jabodetabek', 'jabodetabek', 'Jabodetabek', 'Greater Jakarta', 'Harga OTR Jabodetabek', 'OTR price, Greater Jakarta', 'Jakarta, Bekasi, Bogor, Depok, Tangerang, Tangerang Selatan', 'Jakarta, Bekasi, Bogor, Depok, Tangerang, South Tangerang', '6285286126550', true, 0, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "PriceRegion")
ON CONFLICT ("slug") DO NOTHING;

-- Source: WOM Finance B2C and AEON B2C (October 2026).
-- AEON's payable DP is copied independently, including zero and published promo differences.
WITH offers("partner", "model", "variant", "otrPrice", "rows") AS (VALUES
  ('WOM', 'BEES', 'SINGLE', 23500000, '[
      {"downPayment":3600000,"downPaymentPercent":15.3,"installments":[2056000,1492000,1215000,1053000,946000]},
      {"downPayment":4700000,"downPaymentPercent":20.0,"installments":[1948000,1414000,1153000,999000,898000]},
      {"downPayment":5900000,"downPaymentPercent":25.1,"installments":[1830000,1330000,1084000,940000,845000]},
      {"downPayment":7100000,"downPaymentPercent":30.2,"installments":[1712000,1245000,1016000,882000,793000]},
      {"downPayment":8300000,"downPaymentPercent":35.3,"installments":[1594000,1160000,948000,823000,741000]}
    ]'::jsonb),
  ('WOM', 'ATHENA', 'REGULAR', 31200000, '[
      {"downPayment":4700000,"downPaymentPercent":15.1,"installments":[2720000,1973000,1606000,1390000,1249000]},
      {"downPayment":6300000,"downPaymentPercent":20.2,"installments":[2562000,1859000,1515000,1312000,1179000]},
      {"downPayment":7800000,"downPaymentPercent":25.0,"installments":[2415000,1753000,1429000,1239000,1114000]},
      {"downPayment":9400000,"downPaymentPercent":30.1,"installments":[2257000,1640000,1338000,1161000,1044000]},
      {"downPayment":11000000,"downPaymentPercent":35.3,"installments":[2100000,1527000,1247000,1082000,974000]}
    ]'::jsonb),
  ('WOM', 'ATHENA', 'EXTENDED', 33900000, '[
      {"downPayment":5100000,"downPaymentPercent":15.0,"installments":[2951000,2140000,1742000,1508000,1354000]},
      {"downPayment":6800000,"downPaymentPercent":20.1,"installments":[2784000,2020000,1645000,1425000,1280000]},
      {"downPayment":8500000,"downPaymentPercent":25.1,"installments":[2616000,1900000,1548000,1342000,1206000]},
      {"downPayment":10200000,"downPaymentPercent":30.1,"installments":[2449000,1780000,1452000,1259000,1132000]},
      {"downPayment":11900000,"downPaymentPercent":35.1,"installments":[2282000,1659000,1355000,1176000,1058000]}
    ]'::jsonb),
  ('WOM', 'VICTORY', 'REGULAR', 29850000, '[
      {"downPayment":4500000,"downPaymentPercent":15.1,"installments":[2604000,1889000,1538000,1331000,1196000]},
      {"downPayment":6000000,"downPaymentPercent":20.1,"installments":[2457000,1783000,1452000,1258000,1131000]},
      {"downPayment":7500000,"downPaymentPercent":25.1,"installments":[2309000,1677000,1367000,1185000,1065000]},
      {"downPayment":9000000,"downPaymentPercent":30.2,"installments":[2161000,1571000,1282000,1112000,1000000]},
      {"downPayment":10500000,"downPaymentPercent":35.2,"installments":[2014000,1465000,1196000,1038000,935000]}
    ]'::jsonb),
  ('WOM', 'VICTORY', 'EXTENDED', 32200000, '[
      {"downPayment":4900000,"downPaymentPercent":15.2,"installments":[2801000,2031000,1653000,1431000,1286000]},
      {"downPayment":6500000,"downPaymentPercent":20.2,"installments":[2643000,1918000,1562000,1353000,1216000]},
      {"downPayment":8100000,"downPaymentPercent":25.2,"installments":[2485000,1805000,1471000,1275000,1146000]},
      {"downPayment":9700000,"downPaymentPercent":30.1,"installments":[2328000,1692000,1380000,1197000,1077000]},
      {"downPayment":11300000,"downPaymentPercent":35.1,"installments":[2170000,1579000,1289000,1119000,1007000]}
    ]'::jsonb),
  ('WOM', 'EDPOWER', 'SINGLE', 48200000, '[
      {"downPayment":7300000,"downPaymentPercent":15.1,"installments":[4168000,3021000,2458000,2127000,1911000]},
      {"downPayment":9700000,"downPaymentPercent":20.1,"installments":[3932000,2851000,2321000,2010000,1806000]},
      {"downPayment":12100000,"downPaymentPercent":25.1,"installments":[3695000,2682000,2185000,1892000,1701000]},
      {"downPayment":14500000,"downPaymentPercent":30.1,"installments":[3459000,2512000,2048000,1775000,1597000]},
      {"downPayment":16900000,"downPaymentPercent":35.1,"installments":[3223000,2343000,1911000,1658000,1492000]}
    ]'::jsonb),
  ('AEON', 'BEES', 'SINGLE', 23500000, '[
      {"downPayment":5000000,"promoDownPayment":5000000,"payableDownPayment":500000,"installments":[3588000,1978000,1495000,1276000,1003000]},
      {"downPayment":5500000,"promoDownPayment":5000000,"payableDownPayment":1000000,"installments":[3495000,1926000,1457000,1243000,977000]},
      {"downPayment":6000000,"promoDownPayment":5000000,"payableDownPayment":1500000,"installments":[3402000,1875000,1418000,1211000,951000]},
      {"downPayment":6500000,"promoDownPayment":5000000,"payableDownPayment":2000000,"installments":[3308000,1823000,1380000,1178000,925000]},
      {"downPayment":7000000,"promoDownPayment":5000000,"payableDownPayment":2500000,"installments":[3215000,1771000,1342000,1145000,900000]},
      {"downPayment":8000000,"promoDownPayment":5000000,"payableDownPayment":3000000,"installments":[3028000,1668000,1265000,1080000,848000]},
      {"downPayment":8500000,"promoDownPayment":5000000,"payableDownPayment":3500000,"installments":[2935000,1617000,1227000,1047000,822000]},
      {"downPayment":9000000,"promoDownPayment":5000000,"payableDownPayment":4000000,"installments":[2842000,1565000,1189000,1014000,796000]},
      {"downPayment":9500000,"promoDownPayment":5000000,"payableDownPayment":4500000,"installments":[2749000,1513000,1150000,982000,771000]},
      {"downPayment":10000000,"promoDownPayment":5000000,"payableDownPayment":5000000,"installments":[2655000,1462000,1112000,949000,745000]},
      {"downPayment":10500000,"promoDownPayment":5000000,"payableDownPayment":5500000,"installments":[2562000,1410000,1074000,916000,719000]}
    ]'::jsonb),
  ('AEON', 'EDPOWER', 'SINGLE', 56900000, '[
      {"downPayment":9000000,"promoDownPayment":8700000,"payableDownPayment":300000,"installments":[9173000,5063000,3820000,3262000,2565000]},
      {"downPayment":10000000,"promoDownPayment":8700000,"payableDownPayment":1300000,"installments":[8987000,4960000,3743000,3197000,2514000]},
      {"downPayment":11000000,"promoDownPayment":8700000,"payableDownPayment":2300000,"installments":[8800000,4857000,3667000,3131000,2462000]},
      {"downPayment":12000000,"promoDownPayment":8700000,"payableDownPayment":3300000,"installments":[8614000,4753000,3590000,3066000,2410000]},
      {"downPayment":13000000,"promoDownPayment":8700000,"payableDownPayment":4300000,"installments":[8427000,4650000,3514000,3000000,2359000]},
      {"downPayment":14000000,"promoDownPayment":8700000,"payableDownPayment":5300000,"installments":[8241000,4547000,3437000,2935000,2307000]},
      {"downPayment":15000000,"promoDownPayment":8700000,"payableDownPayment":6300000,"installments":[8054000,4444000,3361000,2870000,2256000]},
      {"downPayment":16000000,"promoDownPayment":8700000,"payableDownPayment":7300000,"installments":[7867000,4340000,3284000,2804000,2204000]},
      {"downPayment":17000000,"promoDownPayment":8700000,"payableDownPayment":8300000,"installments":[7681000,4237000,3207000,2739000,2153000]},
      {"downPayment":18000000,"promoDownPayment":8700000,"payableDownPayment":9300000,"installments":[7494000,4134000,3131000,2673000,2101000]},
      {"downPayment":19000000,"promoDownPayment":8700000,"payableDownPayment":10300000,"installments":[7308000,4031000,3054000,2608000,2049000]}
    ]'::jsonb),
  ('AEON', 'ATHENA', 'REGULAR', 36900000, '[
      {"downPayment":5700000,"promoDownPayment":5700000,"payableDownPayment":0,"installments":[5998000,3309000,2497000,2132000,1676000]},
      {"downPayment":6500000,"promoDownPayment":5700000,"payableDownPayment":800000,"installments":[5848000,3226000,2436000,2080000,1635000]},
      {"downPayment":7000000,"promoDownPayment":5700000,"payableDownPayment":1300000,"installments":[5755000,3175000,2397000,2047000,1609000]},
      {"downPayment":8000000,"promoDownPayment":5700000,"payableDownPayment":2300000,"installments":[5569000,3072000,2321000,1982000,1558000]},
      {"downPayment":8500000,"promoDownPayment":5700000,"payableDownPayment":2800000,"installments":[5475000,3020000,2283000,1949000,1532000]},
      {"downPayment":9000000,"promoDownPayment":5700000,"payableDownPayment":3300000,"installments":[5382000,2968000,2244000,1916000,1506000]},
      {"downPayment":9500000,"promoDownPayment":5700000,"payableDownPayment":3800000,"installments":[5289000,2917000,2206000,1883000,1480000]},
      {"downPayment":10000000,"promoDownPayment":5700000,"payableDownPayment":4300000,"installments":[5196000,2865000,2168000,1851000,1455000]},
      {"downPayment":10500000,"promoDownPayment":5700000,"payableDownPayment":4800000,"installments":[5102000,2814000,2129000,1818000,1429000]},
      {"downPayment":11000000,"promoDownPayment":5700000,"payableDownPayment":5300000,"installments":[5009000,2762000,2091000,1785000,1403000]},
      {"downPayment":11500000,"promoDownPayment":5700000,"payableDownPayment":5800000,"installments":[4916000,2710000,2053000,1753000,1377000]}
    ]'::jsonb),
  ('AEON', 'ATHENA', 'EXTENDED', 39900000, '[
      {"downPayment":6000000,"promoDownPayment":6000000,"payableDownPayment":0,"installments":[6510000,3592000,2710000,2314000,1820000]},
      {"downPayment":6500000,"promoDownPayment":6000000,"payableDownPayment":500000,"installments":[6417000,3541000,2672000,2282000,1794000]},
      {"downPayment":7000000,"promoDownPayment":6000000,"payableDownPayment":1000000,"installments":[6324000,3489000,2634000,2249000,1768000]},
      {"downPayment":8000000,"promoDownPayment":6000000,"payableDownPayment":2000000,"installments":[6137000,3386000,2557000,2184000,1717000]},
      {"downPayment":8500000,"promoDownPayment":6000000,"payableDownPayment":2500000,"installments":[6044000,3334000,2519000,2151000,1691000]},
      {"downPayment":9000000,"promoDownPayment":6000000,"payableDownPayment":3000000,"installments":[5951000,3283000,2481000,2118000,1665000]},
      {"downPayment":9500000,"promoDownPayment":6000000,"payableDownPayment":3500000,"installments":[5857000,3231000,2442000,2085000,1639000]},
      {"downPayment":10000000,"promoDownPayment":6000000,"payableDownPayment":4000000,"installments":[5764000,3179000,2404000,2053000,1613000]},
      {"downPayment":10500000,"promoDownPayment":6000000,"payableDownPayment":4500000,"installments":[5671000,3128000,2366000,2020000,1588000]},
      {"downPayment":11000000,"promoDownPayment":6000000,"payableDownPayment":5000000,"installments":[5578000,3076000,2328000,1987000,1562000]},
      {"downPayment":11500000,"promoDownPayment":6000000,"payableDownPayment":5500000,"installments":[5484000,3025000,2289000,1954000,1536000]}
    ]'::jsonb),
  ('AEON', 'VICTORY', 'REGULAR', 34900000, '[
      {"downPayment":5500000,"promoDownPayment":5050000,"payableDownPayment":450000,"installments":[5656000,3120000,2355000,2011000,1581000]},
      {"downPayment":6000000,"promoDownPayment":5050000,"payableDownPayment":950000,"installments":[5563000,3069000,2316000,1978000,1555000]},
      {"downPayment":6500000,"promoDownPayment":5050000,"payableDownPayment":1450000,"installments":[5469000,3017000,2278000,1945000,1529000]},
      {"downPayment":7000000,"promoDownPayment":5050000,"payableDownPayment":1950000,"installments":[5376000,2965000,2240000,1912000,1503000]},
      {"downPayment":8000000,"promoDownPayment":5050000,"payableDownPayment":2950000,"installments":[5190000,2862000,2163000,1847000,1452000]},
      {"downPayment":8500000,"promoDownPayment":5050000,"payableDownPayment":3450000,"installments":[5096000,2811000,2125000,1814000,1426000]},
      {"downPayment":9000000,"promoDownPayment":5050000,"payableDownPayment":3950000,"installments":[5003000,2759000,2087000,1782000,1400000]},
      {"downPayment":9500000,"promoDownPayment":5050000,"payableDownPayment":4450000,"installments":[4910000,2707000,2048000,1749000,1374000]},
      {"downPayment":10000000,"promoDownPayment":5050000,"payableDownPayment":4950000,"installments":[4816000,2656000,2010000,1716000,1349000]},
      {"downPayment":10500000,"promoDownPayment":5050000,"payableDownPayment":5450000,"installments":[4723000,2604000,1972000,1683000,1323000]},
      {"downPayment":11000000,"promoDownPayment":5050000,"payableDownPayment":5950000,"installments":[4630000,2552000,1934000,1651000,1297000]}
    ]'::jsonb),
  ('AEON', 'VICTORY', 'EXTENDED', 37900000, '[
      {"downPayment":5700000,"promoDownPayment":5700000,"payableDownPayment":0,"installments":[6187000,3414000,2576000,2200000,1729000]},
      {"downPayment":6000000,"promoDownPayment":5700000,"payableDownPayment":300000,"installments":[6131000,3383000,2553000,2180000,1714000]},
      {"downPayment":6500000,"promoDownPayment":5700000,"payableDownPayment":800000,"installments":[6038000,3331000,2514000,2147000,1688000]},
      {"downPayment":7000000,"promoDownPayment":5700000,"payableDownPayment":1300000,"installments":[5945000,3280000,2476000,2114000,1662000]},
      {"downPayment":8000000,"promoDownPayment":5700000,"payableDownPayment":2300000,"installments":[5758000,3176000,2400000,2049000,1611000]},
      {"downPayment":8500000,"promoDownPayment":5700000,"payableDownPayment":2800000,"installments":[5665000,3125000,2361000,2016000,1585000]},
      {"downPayment":9000000,"promoDownPayment":5700000,"payableDownPayment":3300000,"installments":[5572000,3073000,2323000,1984000,1559000]},
      {"downPayment":9500000,"promoDownPayment":5700000,"payableDownPayment":3800000,"installments":[5478000,3022000,2285000,1951000,1533000]},
      {"downPayment":10000000,"promoDownPayment":5700000,"payableDownPayment":4300000,"installments":[5385000,2970000,2247000,1918000,1507000]},
      {"downPayment":10500000,"promoDownPayment":5700000,"payableDownPayment":4800000,"installments":[5292000,2918000,2208000,1885000,1482000]},
      {"downPayment":11000000,"promoDownPayment":5700000,"payableDownPayment":5300000,"installments":[5199000,2867000,2170000,1853000,1456000]}
    ]'::jsonb)
)
INSERT INTO "ConsumerFinancing" (
  "id", "regionId", "partner", "model", "variant", "otrPrice", "tenors", "rows",
  "noteId", "noteEn", "termsId", "termsEn", "updatedAt"
)
SELECT
  'consumer-financing-' || lower(concat_ws('-', o."partner", o."model", o."variant")),
  r."id", o."partner"::"FinancingPartner", o."model"::"ProductModel", o."variant"::"BatteryVariant",
  o."otrPrice",
  CASE WHEN o."partner" = 'WOM' THEN ARRAY[12, 18, 24, 30, 36] ELSE ARRAY[6, 12, 15, 18, 24] END,
  o."rows",
  CASE WHEN o."partner" = 'WOM' THEN 'Referensi WOM Finance. Konfirmasi cakupan wilayah ke sales.' ELSE 'Simulasi AEON, Oktober 2026 · OTR Jabodetabek.' END,
  CASE WHEN o."partner" = 'WOM' THEN 'WOM Finance reference quote. Check area coverage with our sales team.' ELSE 'AEON illustration, October 2026 · Greater Jakarta OTR.' END,
  CASE WHEN o."partner" = 'AEON' THEN 'Siapkan KTP dan KK. Pengajuan melalui aplikasi AEON FAST dengan pendampingan promotor AEON.
AEON dapat meminta dokumen tambahan, menolak pengajuan, atau mengubah penawaran.
Konfirmasi ketersediaan dan ketentuan promo yang tercantum di tabel Oktober 2026 kepada sales.'
    || CASE WHEN o."model" = 'BEES' THEN '
DP yang dibayar mengikuti kolom DP Bayar pada tabel AEON. Konfirmasi nominal akhirnya kepada sales.' ELSE '' END END,
  CASE WHEN o."partner" = 'AEON' THEN 'Prepare your Indonesian ID (KTP) and family card (KK). Apply through the AEON FAST app with an AEON promoter.
AEON may request additional documents, decline applications or change the offer.
Ask our sales team about availability and the terms of the promotion listed in October 2026.'
    || CASE WHEN o."model" = 'BEES' THEN '
The payable amount follows the DP Bayar column in the AEON table. Confirm the final amount with our sales team.' ELSE '' END END,
  CURRENT_TIMESTAMP
FROM offers o
JOIN "PriceRegion" r ON r."slug" = 'jabodetabek';

-- Replace only the legacy cash wording. Leave custom descriptions and other terms intact.

UPDATE "PricingScheme" SET "descriptionId" = 'Harga Cash sudah termasuk STNK, BPKB, dan plat nomor.', "updatedAt" = CURRENT_TIMESTAMP
WHERE "slug" = 'purchase' AND "descriptionId" = 'Harga net berlaku sama untuk pembelian cash, kredit, maupun financing. Sudah termasuk STNK, BPKB, dan plat nomor.';

UPDATE "PricingScheme" SET "descriptionEn" = 'The cash price includes STNK, BPKB, and the number plate.', "updatedAt" = CURRENT_TIMESTAMP
WHERE "slug" = 'purchase' AND "descriptionEn" = 'The net price applies equally to cash, credit, and financing purchases. Includes STNK, BPKB, and number plate.';

UPDATE "PricingTerms" t
SET "termsId" = array_replace(array_replace(array_replace(t."termsId", 'Harga net berlaku untuk pembelian cash, kredit, dan financing.', 'Harga kredit mengikuti penawaran mitra pembiayaan.'), 'Diskon memotong harga OTR, sehingga DP dan angsuran ikut menjadi lebih ringan.', 'Diskon Cash mengurangi harga OTR.'), 'Diskon berlaku untuk pembelian cash, kredit, dan financing.', 'Harga kredit mengikuti penawaran mitra pembiayaan.'), "updatedAt" = CURRENT_TIMESTAMP
FROM "PricingScheme" s
WHERE t."schemeId" = s."id" AND s."slug" = 'purchase'
  AND t."termsId" && ARRAY['Harga net berlaku untuk pembelian cash, kredit, dan financing.', 'Diskon memotong harga OTR, sehingga DP dan angsuran ikut menjadi lebih ringan.', 'Diskon berlaku untuk pembelian cash, kredit, dan financing.'];

UPDATE "PricingTerms" t
SET "termsEn" = array_replace(array_replace(array_replace(t."termsEn", 'The net price applies to cash, credit, and financing purchases.', 'Financing prices follow the partner’s offer.'), 'The discount reduces the OTR price, so down payments and installments become lighter too.', 'The cash discount reduces the OTR price.'), 'The discount applies to cash, credit, and financing purchases.', 'Financing prices follow the partner’s offer.'), "updatedAt" = CURRENT_TIMESTAMP
FROM "PricingScheme" s
WHERE t."schemeId" = s."id" AND s."slug" = 'purchase'
  AND t."termsEn" && ARRAY['The net price applies to cash, credit, and financing purchases.', 'The discount reduces the OTR price, so down payments and installments become lighter too.', 'The discount applies to cash, credit, and financing purchases.'];

COMMIT;
