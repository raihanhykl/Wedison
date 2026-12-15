BEGIN;

ALTER TYPE "FinancingPartner" RENAME TO "LegacyFinancingPartner";

CREATE TABLE "FinancingPartner" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nameKey" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT,
    "updatedById" TEXT,

    CONSTRAINT "FinancingPartner_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "FinancingPartner_nameKey_key" ON "FinancingPartner"("nameKey");

INSERT INTO "FinancingPartner" ("id", "name", "nameKey", "updatedAt") VALUES
    ('WOM', 'WOM Finance', 'wom finance', CURRENT_TIMESTAMP),
    ('AEON', 'AEON', 'aeon', CURRENT_TIMESTAMP);

ALTER TABLE "ConsumerFinancing" RENAME COLUMN "partner" TO "partnerId";
ALTER TABLE "ConsumerFinancing" ALTER COLUMN "partnerId" TYPE TEXT USING "partnerId"::text;
ALTER INDEX "ConsumerFinancing_regionId_partner_model_variant_key" RENAME TO "ConsumerFinancing_regionId_partnerId_model_variant_key";
CREATE INDEX "ConsumerFinancing_partnerId_idx" ON "ConsumerFinancing"("partnerId");

ALTER TABLE "ConsumerFinancing" ADD CONSTRAINT "ConsumerFinancing_partnerId_fkey"
    FOREIGN KEY ("partnerId") REFERENCES "FinancingPartner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

DROP TYPE "LegacyFinancingPartner";

COMMIT;
