import { Body, Controller, Get, Headers, Ip, NotFoundException, Param, Patch, Post } from "@nestjs/common";
import { randomUUID } from "crypto";
import { db } from "../common/database";
import { limiter, verifierAdmin } from "../common/utils";
import { Demande, Statut } from "../dto";

@Controller("demandes")
export class DemandesController {
  @Post()
  async creer(@Body() d: Demande, @Ip() ip: string) {
    limiter(ip);
    return db.demande.create({
      data: {
        recueLe: new Date().toISOString(),
        nom: d.nom,
        telephone: d.telephone,
        destination: d.destination,
        date: d.date,
        personnes: d.personnes,
        message: d.message ?? ""
      }
    });
  }

  @Get()
  liste(@Headers("x-admin-token") token?: string) {
    verifierAdmin(token);
    return db.demande.findMany({ orderBy: { recueLe: "desc" } });
  }

  @Patch(":id")
  async changer(@Param("id") id: string, @Body() s: Statut, @Headers("x-admin-token") token?: string) {
    verifierAdmin(token);
    try {
      return await db.demande.update({ where: { id }, data: { statut: s.statut } });
    } catch {
      throw new NotFoundException();
    }
  }
}
