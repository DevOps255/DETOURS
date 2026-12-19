import { Body, Controller, Post } from "@nestjs/common";
import { db } from "../common/database";
import { Abonne } from "../dto";

@Controller("abonnes")
export class AbonnesController {
  @Post()
  async creer(@Body() a: Abonne) {
    try {
      await db.abonne.create({ data: { email: a.email } });
    } catch {
      // Ignorer si déjà existant
    }
    return { ok: true };
  }
}
