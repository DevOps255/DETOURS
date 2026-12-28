import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  private isConnected = false;

  constructor() {
    super({
      log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
    });
  }

  async onModuleInit() {
    await this.connectWithRetry();
  }

  async connectWithRetry(retries = 5, delay = 2000): Promise<boolean> {
    if (!process.env.DATABASE_URL) {
      this.logger.error("DATABASE_URL environment variable is not defined!");
      return false;
    }

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        await this.$connect();
        this.isConnected = true;
        this.logger.log("Successfully connected to PostgreSQL database via Prisma.");
        return true;
      } catch (error) {
        this.logger.warn(
          `Failed to connect to database (attempt ${attempt}/${retries}): ${(error as Error).message}`
        );
        if (attempt < retries) {
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }
    this.logger.error("Could not establish database connection after maximum retries.");
    return false;
  }

  async onModuleDestroy() {
    try {
      await this.$disconnect();
      this.isConnected = false;
      this.logger.log("Disconnected from database.");
    } catch (error) {
      this.logger.error(`Error disconnecting from database: ${(error as Error).message}`);
    }
  }

  get healthCheck(): boolean {
    return this.isConnected;
  }
}
