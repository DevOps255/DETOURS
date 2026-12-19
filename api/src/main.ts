import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { db } from "./common/database";
import { AppModule } from "./app.module";

async function main() {
  console.log(`Démarrage de l'API sur le port ${process.env.PORT ?? 4000}`);
  if (process.env.ADMIN_TOKEN) {
    console.log(`Token d'administration chargé : ${process.env.ADMIN_TOKEN.slice(0, 3)}...`);
  } else {
    console.error("ATTENTION : Aucun ADMIN_TOKEN n'est défini dans l'environnement !");
  }

  // Migration initiale des destinations (seulement si la table est vide)
  if (await db.destination.count() === 0) {
    console.log("Initialisation des données par défaut...");
    const d = [
      { id: "koutammakou", nom: "Koutammakou", region: "Kara", img: "koutammakou.jpg", resume: "Le pays des Batammariba et leurs maisons-tours en terre, inscrit au patrimoine mondial de l’UNESCO.", aVoir: JSON.stringify(["Les takienta, maisons à étage en terre", "Les paysages de Nadoba", "Une visite avec un guide du village"]), prix: 145000, jours: 3 },
      { id: "kpalime", nom: "Kpalimé", region: "Plateaux", img: "kpalime.jpg", resume: "Collines boisées, cascades et ateliers d’artisans.", aVoir: JSON.stringify(["Le mont Agou", "Les cascades des environs", "Le centre artisanal"]), prix: 65000, jours: 2 },
      { id: "togoville", nom: "Togoville", region: "Maritime", img: "togoville.jpg", resume: "Une ville historique au bord du lac Togo, qu’on rejoint en pirogue.", aVoir: JSON.stringify(["La traversée du lac", "La cathédrale", "Les lieux de mémoire de la ville"]), prix: 30000, jours: 1 },
    ];
    for (const item of d) await db.destination.create({ data: item });
  }

  // Départs d’exemple
  if (await db.depart.count() === 0) {
    const prix = { koutammakou: 145000, kpalime: 65000, togoville: 30000 };
    for (const [dest, p] of Object.entries(prix))
      for (const jours of [15, 45])
        await db.depart.create({
          data: {
            destination: dest,
            date: new Date(Date.now() + jours * 864e5).toISOString().slice(0, 10),
            places: 12,
            prix: p
          }
        });
  }

  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: process.env.WEB_ORIGIN ?? "http://localhost:3000",
    allowedHeaders: ["Content-Type", "x-admin-token"],
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  await app.listen(process.env.PORT ?? 4000);
}
main();
