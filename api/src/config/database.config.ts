export interface DatabaseConfig {
  databaseUrl: string;
  isConfigured: boolean;
  maxConnections: number;
}

export const getDatabaseConfig = (): DatabaseConfig => {
  const url = process.env.DATABASE_URL?.trim() || "";
  return {
    databaseUrl: url,
    isConfigured: url.length > 0,
    maxConnections: parseInt(process.env.DB_MAX_CONNECTIONS ?? "10", 10),
  };
};
