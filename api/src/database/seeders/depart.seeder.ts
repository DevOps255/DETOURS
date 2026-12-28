import { PrismaClient } from "@prisma/client";

export async function seedDeparts(prisma: PrismaClient): Promise<void> {
  const count = await prisma.depart.count();
  if (count > 0) return;

  const destinations = await prisma.destination.findMany();
  const intervals = [10, 20, 35, 50, 75];

  for (const dest of destinations) {
    for (const offsetDays of intervals) {
      const departureDate = new Date(Date.now() + offsetDays * 86_400_000)
        .toISOString()
        .slice(0, 10);

      await prisma.depart.create({
        data: {
          destination: dest.id,
          date: departureDate,
          places: 12,
          prix: dest.prix,
        },
      });
    }
  }
}
