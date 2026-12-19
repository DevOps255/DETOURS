import { PrismaClient } from "@prisma/client";
import "dotenv/config";

export const db = new PrismaClient();

/**
 * Note: Table initialization is now handled via Prisma Migrate.
 * See api/prisma/schema.prisma
 */
