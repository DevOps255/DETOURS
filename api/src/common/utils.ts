import { HttpException, UnauthorizedException } from "@nestjs/common";

const essais = new Map<string, number[]>();

export function limiter(ip: string) {
  const recents = (essais.get(ip) ?? []).filter((t) => Date.now() - t < 600_000);
  if (recents.length >= 5) throw new HttpException("Too many requests", 429);
  essais.set(ip, [...recents, Date.now()]);
}

export function verifierAdmin(token?: string) {
  const secret = process.env.ADMIN_TOKEN?.trim();
  const received = token?.trim();

  if (!secret) {
    console.error("CRITICAL ERROR: ADMIN_TOKEN is not defined in API .env file.");
    throw new UnauthorizedException("Server configuration missing");
  }

  if (received !== secret) {
    console.warn(`Access denied. Token received: ${token ? "present" : "absent"} (length: ${token?.length}, secret_length: ${process.env.ADMIN_TOKEN?.length})`);
    throw new UnauthorizedException("Invalid code");
  }
}
