export interface AppConfig {
  port: number;
  nodeEnv: string;
  webOrigin: string;
  apiPrefix: string;
}

export const getAppConfig = (): AppConfig => ({
  port: parseInt(process.env.PORT ?? "4000", 10),
  nodeEnv: process.env.NODE_ENV ?? "development",
  webOrigin: process.env.WEB_ORIGIN ?? "http://localhost:3000",
  apiPrefix: process.env.API_PREFIX ?? "",
});
