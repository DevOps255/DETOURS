import { DatabaseSync } from "node:sqlite";
import { PrismaClient } from "@prisma/client";
import "dotenv/config";

const sqlite = new DatabaseSync(process.env.DB_FILE ?? "detours.db");
const prisma = new PrismaClient();

async function migrate() {
  console.log("Démarrage de la migration SQLite -> PostgreSQL...");

  // Destinations
  const destinations : any[] = sqlite.prepare("SELECT * FROM destinations").all();
  for (const d of destinations) {
    await prisma.destination.upsert({
      where: { id: d.id },
      update: d,
      create: d
    });
  }
  console.log(`${destinations.length} destinations migrées.`);

  // Departs
  const departs : any[] = sqlite.prepare("SELECT * FROM departs").all();
  for (const d of departs) {
    await prisma.depart.upsert({
      where: { id: d.id },
      update: d,
      create: d
    });
  }
  console.log(`${departs.length} départs migrés.`);

  // Demandes
  const demandes : any[] = sqlite.prepare("SELECT * FROM demandes").all();
  for (const d of demandes) {
    await prisma.demande.upsert({
      where: { id: d.id },
      update: d,
      create: d
    });
  }
  console.log(`${demandes.length} demandes migrées.`);

  // Abonnes
  const abonnes : any[] = sqlite.prepare("SELECT * FROM abonnes").all();
  for (const a of abonnes) {
    await prisma.abonne.upsert({
      where: { email: a.email },
      update: a,
      create: a
    });
  }
  console.log(`${abonnes.length} abonnés migrés.`);

  // Reservations
  const reservations : any[] = sqlite.prepare("SELECT * FROM reservations").all();
  for (const r of reservations) {
    const data = {
      ...r,
      expireLe: BigInt(r.expireLe)
    };
    await prisma.reservation.upsert({
      where: { id: r.id },
      update: data,
      create: data
    });
  }
  console.log(`${reservations.length} réservations migrées.`);

  console.log("Migration terminée avec succès !");
}

migrate()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
