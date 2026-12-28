import { getAppConfig } from "./app.config";
import { getDatabaseConfig } from "./database.config";
import { getAuthConfig } from "./auth.config";
import { getPaymentConfig } from "./payment.config";

export * from "./app.config";
export * from "./database.config";
export * from "./auth.config";
export * from "./payment.config";

export const config = {
  app: getAppConfig(),
  database: getDatabaseConfig(),
  auth: getAuthConfig(),
  payment: getPaymentConfig(),
};

export default config;
