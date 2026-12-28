import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { seedDestinations } from "./destination.seeder";
import { seedDeparts } from "./depart.seeder";

@Injectable()
export class DatabaseSeeder {
  private readonly logger = new Logger(DatabaseSeeder.name);

  constructor(private readonly prisma: PrismaService) {}

  async seed(): Promise<void> {
    try {
      this.logger.log("Checking database seeds...");
      await seedDestinations(this.prisma);
      await seedDeparts(this.prisma);
      this.logger.log("Database seed check completed.");
    } catch (error) {
      this.logger.warn(`Database seeding skipped or failed: ${(error as Error).message}`);
    }
  }
}
