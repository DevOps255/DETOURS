import { HttpException, UnauthorizedException } from "@nestjs/common";

const ipAttempts = new Map<string, number[]>();

export function limiter(ip: string, maxAttempts = 10, windowMs = 600_000): void {
  const now = Date.now();
  const recent = (ipAttempts.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= maxAttempts) {
    throw new HttpException({ statusCode: 429, message: "Too many requests. Please try again later." }, 429);
  }
  ipAttempts.set(ip, [...recent, now]);
}

export function verifierAdmin(token?: string): void {
  const secret = process.env.ADMIN_TOKEN?.trim();
  const received = token?.trim();

  if (!secret) {
    console.error("[Auth] CRITICAL ERROR: ADMIN_TOKEN is not defined in environment.");
    throw new UnauthorizedException("Server configuration missing for admin access");
  }

  if (!received || received !== secret) {
    console.warn(`[Auth] Access denied. Token received: ${received ? "invalid" : "missing"}`);
    throw new UnauthorizedException("Invalid admin authorization token");
  }
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function safeJsonParse<T>(jsonStr: string, defaultValue: T): T {
  try {
    return JSON.parse(jsonStr) as T;
  } catch {
    return defaultValue;
  }
}
