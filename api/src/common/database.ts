import { PrismaClient } from "@prisma/client";
import "dotenv/config";

export const db = new PrismaClient();

/**
 * Note: L'initialisation des tables se fait maintenant via Prisma Migrate.
 * Voir api/prisma/schema.prisma
 */
