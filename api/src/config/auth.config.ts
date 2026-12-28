export interface AuthConfig {
  adminToken: string;
  isConfigured: boolean;
  rateLimitMaxAttempts: number;
  rateLimitWindowMs: number;
}

export const getAuthConfig = (): AuthConfig => {
  const token = process.env.ADMIN_TOKEN?.trim() || "";
  return {
    adminToken: token,
    isConfigured: token.length > 0,
    rateLimitMaxAttempts: parseInt(process.env.RATE_LIMIT_MAX ?? "10", 10),
    rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? "600000", 10),
  };
};
