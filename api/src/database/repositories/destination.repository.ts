import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { Destination, Prisma } from "@prisma/client";

@Injectable()
export class DestinationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Destination[]> {
    return this.prisma.destination.findMany({
      orderBy: { nom: "asc" },
    });
  }

  async findById(id: string): Promise<Destination | null> {
    return this.prisma.destination.findUnique({
      where: { id },
      include: {
        departs: {
          orderBy: { date: "asc" },
        },
      },
    });
  }

  async findByRegion(region: string): Promise<Destination[]> {
    return this.prisma.destination.findMany({
      where: { region },
      orderBy: { nom: "asc" },
    });
  }

  async create(data: Prisma.DestinationCreateInput): Promise<Destination> {
    return this.prisma.destination.create({ data });
  }

  async update(id: string, data: Prisma.DestinationUpdateInput): Promise<Destination> {
    return this.prisma.destination.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<Destination> {
    return this.prisma.destination.delete({
      where: { id },
    });
  }

  async count(): Promise<number> {
    return this.prisma.destination.count();
  }
}
