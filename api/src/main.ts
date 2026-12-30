import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { db } from "./common/database";
import { AppModule } from "./app.module";
import { seedDestinations, seedDeparts } from "./database/seeders";

async function main() {
  console.log(`Starting API on port ${process.env.PORT ?? 4000}`);
  if (process.env.ADMIN_TOKEN) {
    console.log(`Admin token loaded: ${process.env.ADMIN_TOKEN.slice(0, 3)}...`);
  } else {
    console.error("WARNING: No ADMIN_TOKEN defined in environment!");
  }

  // Ensure initial destinations and departures exist (idempotent, preserves admin edits)
  try {
    await seedDestinations(db);
    await seedDeparts(db);
  } catch (e: any) {
    console.warn("Seeding initial data bypassed or database issue:", e?.message ?? e);
  }

  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: process.env.WEB_ORIGIN ?? "http://localhost:3000",
    allowedHeaders: ["Content-Type", "x-admin-token"],
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  await app.listen(process.env.PORT ?? 4000);
}
main();
