import { PrismaClient } from "@prisma/client";

export async function seedDestinations(prisma: PrismaClient): Promise<void> {
  const initialDestinations = [
    {
      id: "koutammakou",
      nom: "Koutammakou",
      region: "Kara",
      img: "koutammakou.jpg",
      resume: "Le pays des Batammariba et leurs maisons-tours en terre, classé au patrimoine mondial de l'UNESCO.",
      aVoir: JSON.stringify([
        "Les takienta, maisons à étage en terre",
        "Les paysages de Nadoba",
        "Une visite avec un guide du village",
      ]),
      prix: 145000,
      jours: 3,
    },
    {
      id: "kpalime",
      nom: " cascade de Kpalimé",
      region: "Plateaux",
      img: "kpalime.jpg",
      resume: "Collines verdoyantes, cascades rafraîchissantes et ateliers d'artisans réputés.",
      aVoir: JSON.stringify([
        "Le mont Agou, plus haut sommet du Togo",
        "Les cascades des environs (Womé, Kpimé)",
        "Le centre artisanal et les plantations de café-cacao",
      ]),
      prix: 65000,
      jours: 2,
    },
    {
      id: "togoville",
      nom: "Togoville",
      region: "Maritime",
      img: "togoville.jpg",
      resume: "Une cité historique berceau des traditions au bord du lac Togo, accessible en pirogue.",
      aVoir: JSON.stringify([
        "La traversée du lac Togo en pirogue",
        "La cathédrale Notre-Dame du Lac",
        "Les sanctuaires traditionnels et lieux de mémoire",
      ]),
      prix: 30000,
      jours: 1,
    },
    {
      id: "aneho",
      nom: "Aného",
      region: "Maritime",
      img: "aneho.jpg",
      resume: "Ancienne capitale coloniale entre lagune et océan Atlantique, riche d'histoire.",
      aVoir: JSON.stringify([
        "Les embouchures du fleuve Mono",
        "L'architecture coloniale",
        "Les plages de sable fin",
      ]),
      prix: 35000,
      jours: 1,
    },
    {
      id: "aledjo",
      nom: "Faille d'Alédjo",
      region: "Centrale",
      img: "aledjo.jpg",
      resume: "Une impressionnante brèche rocheuse taillée dans la montagne pour ouvrir la route du nord.",
      aVoir: JSON.stringify([
        "La traversée de la faille rocheuse",
        "Le panorama sur la chaîne de l'Atakora",
        "Les villages environnants",
      ]),
      prix: 85000,
      jours: 2,
    },
    {
      id: "fazao-malfakassa",
      nom: "Parc National de Fazao-Malfakassa",
      region: "Centrale",
      img: "fazao.jpg",
      resume: "La plus vaste réserve naturelle protégée du Togo, abritant collines, savanes et faune variée.",
      aVoir: JSON.stringify([
        "Safari d'observation de la faune",
        "Randonnées sur les crêtes de Malfakassa",
        "Les cascades et rivières sauvages",
      ]),
      prix: 120000,
      jours: 3,
    },
    {
      id: "plage-de-lome",
      nom: "Plage de Lomé",
      region: "Maritime",
      img: "plage-de-lome.jpg",
      resume: "Une longue plage de sable fin bordée de cocotiers le long du golfe de Guinée, idéale pour la détente et les couchers de soleil.",
      aVoir: JSON.stringify([
        "La promenade du front de mer et les cocotiers",
        "Les clubs et restaurants de plage",
        "Le coucher de soleil sur l'océan Atlantique",
      ]),
      prix: 20000,
      jours: 1,
    },
    {
      id: "cascade-de-kpime",
      nom: "Cascade de Kpimé",
      region: "Plateaux",
      img: "cascade-de-kpime.jpg",
      resume: "Une chute d'eau spectaculaire nichée dans les collines verdoyantes de la région de Kpalimé.",
      aVoir: JSON.stringify([
        "La chute d'eau de Kpimé et son bassin naturel",
        "Le sentier pédestre à travers la forêt tropicale",
        "Les panoramas sur la vallée environnante",
      ]),
      prix: 45000,
      jours: 1,
    },
    {
      id: "maison-des-esclaves",
      nom: "La Maison des Esclaves",
      region: "Maritime",
      img: "maison-des-esclaves.jpg",
      resume: "Un site mémoriel historique à Agbodrafo (Wood Home) retraçant l'histoire de la traite négrière sur la côte togolaise.",
      aVoir: JSON.stringify([
        "La visite guidée de la maison Wood Home et du caveau",
        "Le puits des enchaînés à Agbodrafo",
        "Le musée mémoriel et les témoignages historiques",
      ]),
      prix: 25000,
      jours: 1,
    },
  ];

  for (const item of initialDestinations) {
    await prisma.destination.upsert({
      where: { id: item.id },
      update: { img: item.img },
      create: item,
    });
  }
}


