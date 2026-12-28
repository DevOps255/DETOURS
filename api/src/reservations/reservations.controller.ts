import { BadRequestException, Body, ConflictException, Controller, Get, Headers, Ip, NotFoundException, Param, Patch, Post, Query, ServiceUnavailableException } from "@nestjs/common";
import { db } from "../common/database";
import { limiter, verifierAdmin } from "../common/utils";
import { Depart, Paiement, Reservation } from "../dto";

async function trouver(id: string): Promise<any> {
  const r = await db.reservation.findUnique({
    where: { id },
    include: { depart: true }
  });
  if (!r) throw new NotFoundException();
  
  let statut = r.statut;
  if (statut === "en_attente" && r.expireLe <= BigInt(Math.floor(Date.now() / 1000))) {
    statut = "expiree";
  }

  return {
    id: r.id,
    departId: r.departId,
    nom: r.nom,
    personnes: r.personnes,
    total: r.total,
    acompte: r.acompte,
    operateur: r.operateur,
    statut,
    expireLe: r.expireLe.toString(),
    destination: r.depart.destination,
    date: r.depart.date
  };
}

async function getDepartsWithLibres(where: any = {}) {
  const now = BigInt(Math.floor(Date.now() / 1000));
  const departs = await db.depart.findMany({
    where,
    include: {
      reservations: {
        where: {
          OR: [
            { statut: "payee" },
            { AND: [{ statut: "en_attente" }, { expireLe: { gt: now } }] }
          ]
        }
      }
    }
  });

  return departs.map(d => ({
    ...d,
    libres: d.places - d.reservations.reduce((sum, r) => sum + r.personnes, 0)
  }));
}

@Controller()
export class ReservationsController {
  @Get("departs")
  async departs(@Query("destination") destination = "") {
    const now = new Date().toISOString().slice(0, 10);
    const results = await getDepartsWithLibres({
      destination: destination || undefined,
      date: { gt: now }
    });
    return results.sort((a, b) => a.date.localeCompare(b.date));
  }

  @Post("reservations")
  async reserver(@Body() r: Reservation, @Ip() ip: string) {
    limiter("r" + ip);
    const nowStr = new Date().toISOString().slice(0, 10);
    const ds = await getDepartsWithLibres({ id: r.departId, date: { gt: nowStr } });
    const d = ds[0];
    
    if (!d) throw new BadRequestException("Departure unavailable");
    if (r.personnes > d.libres) throw new ConflictException("Not enough seats available");
    
    const total = d.prix * r.personnes;
    const res = await db.reservation.create({
      data: {
        departId: r.departId,
        nom: r.nom,
        telephone: r.telephone,
        personnes: r.personnes,
        total: total,
        acompte: Math.ceil(total * 0.3),
        statut: "en_attente",
        expireLe: BigInt(Math.floor(Date.now() / 1000) + 900)
      }
    });
    return { id: res.id };
  }

  @Get("reservations/:id")
  voir(@Param("id") id: string) { return trouver(id); }

  @Post("reservations/:id/paiement")
  async payer(@Param("id") id: string, @Body() p: Paiement) {
    if (process.env.PAIEMENT_SIMULE !== "1") throw new ServiceUnavailableException("Payment not configured");
    const r = await trouver(id);
    if (r.statut !== "en_attente") throw new ConflictException("Reservation expired or already paid");
    
    await db.reservation.update({
      where: { id },
      data: { statut: "payee", operateur: p.operateur }
    });
    return trouver(id);
  }

  @Get("admin/reservations")
  async toutes(@Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    const rs = await db.reservation.findMany({
      include: { depart: true },
      orderBy: { expireLe: "desc" }
    });
    return rs.map(r => ({
      ...r,
      expireLe: r.expireLe.toString(),
      destination: r.depart.destination,
      date: r.depart.date
    }));
  }

  @Patch("admin/reservations/:id")
  async modifierReservation(@Param("id") id: string, @Body() r: any, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    const data: any = {};
    if (r.nom) data.nom = r.nom;
    if (r.telephone) data.telephone = r.telephone;
    if (r.statut) data.statut = r.statut;
    
    if (Object.keys(data).length === 0) return { id };
    const updated = await db.reservation.update({ where: { id }, data });
    return { ...updated, expireLe: updated.expireLe.toString() };
  }

  @Get("admin/departs")
  stock(@Headers("x-admin-token") t?: string) { 
    verifierAdmin(t); 
    return getDepartsWithLibres(); 
  }

  @Post("admin/departs")
  ajouter(@Body() d: Depart, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    return db.depart.create({ data: d });
  }
}
