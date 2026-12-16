/**
 * Seed the demo product catalogue into MongoDB.
 *
 * Safe to run repeatedly: products are upserted by unique SKU, so no duplicate
 * products are created. Replace DEMO_PRODUCTS with real catalogue data later.
 */
import fs from "node:fs";

function loadEnvLocal() {
  const path = ".env.local";
  if (!fs.existsSync(path)) return;
  const contents = fs.readFileSync(path, "utf8");
  for (const rawLine of contents.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const index = line.indexOf("=");
    if (index === -1) continue;
    const key = line.slice(0, index).trim();
    let value = line.slice(index + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}

async function main() {
  loadEnvLocal();

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not set. Copy .env.example to .env.local and fill it in.");
  }

  const { connectToDatabase } = await import("../lib/db/connect");
  const { ProductModel } = await import("../lib/models/product");
  const { DEMO_PRODUCTS } = await import("../lib/catalog/demo-products");

  await connectToDatabase();
  await ProductModel.syncIndexes();

  let created = 0;
  let updated = 0;

  for (const product of DEMO_PRODUCTS) {
    const result = await ProductModel.updateOne(
      { sku: product.sku },
      {
        $set: {
          ...product,
          isDemo: true,
          active: true,
        },
        $setOnInsert: { createdAt: new Date() },
      },
      { upsert: true },
    );

    if (result.upsertedCount > 0) created += 1;
    else updated += 1;
  }

  console.log(
    `Seed complete: ${created} created, ${updated} updated, ${DEMO_PRODUCTS.length} demo products total.`,
  );
  await (await import("mongoose")).default.disconnect();
}

main().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
