import { Body, Controller, Delete, Get, Headers, Param, Patch, Post } from "@nestjs/common";
import { db } from "../common/database";
import { verifierAdmin } from "../common/utils";
import { DestinationDetail } from "../dto";

@Controller("destinations")
export class PublicDestinationsController {
  @Get()
  liste() { return db.destination.findMany(); }
}

@Controller("admin/destinations")
export class AdminDestinationsController {
  @Get()
  liste(@Headers("x-admin-token") t?: string) { verifierAdmin(t); return db.destination.findMany(); }

  @Post()
  async creer(@Body() d: DestinationDetail, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    return db.destination.create({ data: d });
  }

  @Patch(":id")
  async modifier(@Param("id") id: string, @Body() d: Partial<DestinationDetail>, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    const { id: _, ...data } = d;
    return db.destination.update({ where: { id }, data });
  }

  @Delete(":id")
  async supprimer(@Param("id") id: string, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    return db.destination.delete({ where: { id } });
  }
}
