import { HttpException, UnauthorizedException } from "@nestjs/common";

const essais = new Map<string, number[]>();

export function limiter(ip: string) {
  const recents = (essais.get(ip) ?? []).filter((t) => Date.now() - t < 600_000);
  if (recents.length >= 5) throw new HttpException("Trop de demandes", 429);
  essais.set(ip, [...recents, Date.now()]);
}

export function verifierAdmin(token?: string) {
  const secret = process.env.ADMIN_TOKEN?.trim();
  const received = token?.trim();

  if (!secret) {
    console.error("ERREUR CRITIQUE : ADMIN_TOKEN n'est pas défini dans le fichier .env de l'API.");
    throw new UnauthorizedException("Configuration serveur manquante");
  }

  if (received !== secret) {
    console.warn(`Tentative d'accès refusée. Token reçu: ${token ? "présent" : "absent"} (longueur: ${token?.length}, secret_longueur: ${process.env.ADMIN_TOKEN?.length})`);
    throw new UnauthorizedException("Code invalide");
  }
}
