import { Router } from "express";
import { prisma, type Prisma } from "../../lib/prisma.js";
import { logActivity } from "../../lib/activity.js";
import { CacheTags, invalidate } from "../../lib/cache.js";
import { badRequest, conflict, notFound } from "../../lib/errors.js";
import { requireWrite } from "../../middleware/auth.js";
import { getValidated, validate } from "../../middleware/validate.js";
import { consumerFinancingSchema, copyConsumerFinancingSchema, financingPartnerSchema } from "./consumer-financing.js";

export const consumerFinancingRouter = Router();
const bust = () => invalidate([CacheTags.pricing, CacheTags.dashboard]);

consumerFinancingRouter.post("/partners", requireWrite("pricing"), validate(financingPartnerSchema), async (req, res, next) => {
  try {
    const data = getValidated<typeof financingPartnerSchema>(req);
    const item = await prisma.financingPartner.create({ data: { ...data, nameKey: data.name.toLowerCase() } });
    bust();
    logActivity(req, { action: "create", entity: "financing_partner", entityId: item.id, summary: `Added financing partner ${item.name}` });
    res.status(201).json({ ok: true, data: item });
  } catch (error) {
    next(error);
  }
});

consumerFinancingRouter.patch("/partners/:id", requireWrite("pricing"), validate(financingPartnerSchema), async (req, res, next) => {
  try {
    const id = req.params.id as string;
    const data = getValidated<typeof financingPartnerSchema>(req);
    const item = await prisma.financingPartner.update({ where: { id }, data: { ...data, nameKey: data.name.toLowerCase() } });
    bust();
    logActivity(req, { action: "update", entity: "financing_partner", entityId: item.id, summary: `Updated financing partner ${item.name}` });
    res.json({ ok: true, data: item });
  } catch (error) {
    next(error);
  }
});

consumerFinancingRouter.put("/", requireWrite("pricing"), validate(consumerFinancingSchema), async (req, res, next) => {
  try {
    const { regionId, partnerId, model, variant, ...data } = getValidated<typeof consumerFinancingSchema>(req);
    const [region, partner] = await Promise.all([
      prisma.priceRegion.findUnique({ where: { id: regionId }, select: { id: true } }),
      prisma.financingPartner.findUnique({ where: { id: partnerId }, select: { name: true } }),
    ]);
    if (!region) throw notFound("Price region not found");
    if (!partner) throw notFound("Financing partner not found");

    const key = { regionId, partnerId, model, variant };
    const item = await prisma.consumerFinancing.upsert({
      where: { regionId_partnerId_model_variant: key },
      create: { ...key, ...data },
      update: data,
    });
    bust();
    logActivity(req, { action: "update", entity: "consumer_financing", entityId: item.id, summary: `Saved ${partner.name} financing for ${model} ${variant}`, meta: key });
    res.json({ ok: true, data: item });
  } catch (error) {
    next(error);
  }
});

const targetKey = (item: { partnerId: string; model: string; variant: string }) =>
  `${item.partnerId}:${item.model}:${item.variant}`;

consumerFinancingRouter.post("/copy", requireWrite("pricing"), validate(copyConsumerFinancingSchema), async (req, res, next) => {
  try {
    const { regionId, targets, policy, copyNotes, copyTerms } = getValidated<typeof copyConsumerFinancingSchema>(req);
    const result = await prisma.$transaction(async (tx) => {
      const region = await tx.priceRegion.findUnique({ where: { id: regionId }, select: { nameId: true } });
      if (!region) throw notFound("Destination region not found");

      const sourceIds = [...new Set(targets.map((target) => target.sourceId))];
      const sources = await tx.consumerFinancing.findMany({ where: { id: { in: sourceIds } } });
      const sourceById = new Map(sources.map((source) => [source.id, source]));
      const partnerIds = [...new Set(sources.map((source) => source.partnerId))];
      const existing = await tx.consumerFinancing.findMany({ where: { regionId, partnerId: { in: partnerIds } } });
      const existingByKey = new Map(existing.map((item) => [targetKey(item), item]));
      const seen = new Set<string>();

      // Check every source and destination against the preview before applying the batch.
      const copies = targets.map((target) => {
        const source = sourceById.get(target.sourceId);
        if (!source || source.updatedAt.toISOString() !== target.sourceUpdatedAt) {
          throw conflict("A source scheme changed. Review the refreshed preview before copying.");
        }
        const location = { regionId, partnerId: source.partnerId, model: target.model, variant: target.variant };
        const key = targetKey(location);
        if (seen.has(key)) throw badRequest("A destination can only be selected once");
        seen.add(key);

        const destination = existingByKey.get(key);
        if (destination?.id === source.id) throw badRequest("Source and destination must be different");
        if (policy === "replace" && (destination?.updatedAt.toISOString() ?? null) !== target.targetUpdatedAt) {
          throw conflict("A destination scheme changed. Review the refreshed preview before copying.");
        }
        return { source, destination, location };
      });

      let created = 0;
      let replaced = 0;
      let skipped = 0;
      for (const { source, destination, location } of copies) {
        if (destination && policy === "skip") {
          skipped++;
          continue;
        }

        const amounts = { otrPrice: source.otrPrice, tenors: source.tenors, rows: source.rows as Prisma.InputJsonValue };
        const notes = copyNotes ? { noteId: source.noteId, noteEn: source.noteEn } : {};
        const terms = copyTerms ? { termsId: source.termsId, termsEn: source.termsEn } : {};
        if (destination) {
          await tx.consumerFinancing.update({ where: { id: destination.id }, data: { ...amounts, ...notes, ...terms } });
          replaced++;
        } else {
          await tx.consumerFinancing.create({ data: { ...location, ...amounts, ...notes, ...terms, isActive: source.isActive } });
          created++;
        }
      }
      return { created, replaced, skipped, regionName: region.nameId };
    }, { isolationLevel: "Serializable", timeout: 15_000 });

    const { regionName, ...counts } = result;
    if (counts.created || counts.replaced) {
      bust();
      logActivity(req, { action: "update", entity: "consumer_financing", summary: `Copied installment schemes to ${regionName}`, meta: { regionId, ...counts } });
    }
    res.json({ ok: true, data: counts });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && (error.code === "P2034" || error.code === "P2002")) {
      return next(conflict("A destination scheme changed. Review the refreshed preview before copying."));
    }
    next(error);
  }
});
