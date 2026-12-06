/**
 * One-time migration: rename every booking ID "BKG-xxxx" to "INT-xxxx" (same number).
 *
 * Only `bookings.bookingId` stores the code as text — packages, stuffings, invoices, etc. link to
 * bookings by ObjectId — so this is the only field that needs changing. Soft-deleted bookings are
 * renamed too, since they still hold their ID in the unique index.
 *
 * NOTE: bundle barcode labels already printed with "BKG-…" will no longer scan after this runs —
 * reprint them.
 *
 * Dry run (default — lists what would change, writes nothing):
 *   npx tsx src/scripts/renameBookingIdsBkgToInt.ts
 * Apply:
 *   npx tsx src/scripts/renameBookingIdsBkgToInt.ts --apply
 *
 * Uses MONGO_URI / DB_NAME from .env — check they point at the database you mean before applying.
 */

import mongoose from "mongoose";
import config from "../config/dbConfig.js";

const APPLY = process.argv.includes("--apply");

async function main(): Promise<void> {
  if (!config.mongoURI) throw new Error("MONGO_URI is not set");
  await mongoose.connect(config.mongoURI, config.dbName ? { dbName: config.dbName } : {});
  const bookings = mongoose.connection.collection("bookings");
  console.log(`Database: ${mongoose.connection.name}  Mode: ${APPLY ? "APPLY" : "DRY RUN"}`);

  const old = await bookings
    .find({ bookingId: /^BKG-/ }, { projection: { bookingId: 1 } })
    .toArray();
  console.log(`Found ${old.length} booking(s) with a BKG- ID.`);

  let renamed = 0;
  const conflicts: string[] = [];
  for (const doc of old) {
    const from = String(doc.bookingId);
    const to = from.replace(/^BKG-/, "INT-");
    if (await bookings.findOne({ bookingId: to }, { projection: { _id: 1 } })) {
      conflicts.push(`${from} -> ${to} (already taken)`);
      continue;
    }
    console.log(`  ${from} -> ${to}`);
    if (APPLY) {
      await bookings.updateOne({ _id: doc._id, bookingId: from }, { $set: { bookingId: to } });
    }
    renamed++;
  }

  console.log(`${APPLY ? "Renamed" : "Would rename"} ${renamed} booking(s).`);
  if (conflicts.length) {
    console.log(`Skipped ${conflicts.length} because the INT- ID already exists:`);
    conflicts.forEach((c) => console.log(`  ${c}`));
  }
  if (!APPLY) console.log("Nothing was written. Re-run with --apply to make the change.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
