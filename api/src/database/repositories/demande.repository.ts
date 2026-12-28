import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { Demande, Prisma } from "@prisma/client";

@Injectable()
export class DemandeRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Demande[]> {
    return this.prisma.demande.findMany({
      orderBy: { recueLe: "desc" },
    });
  }

  async findById(id: string): Promise<Demande | null> {
    return this.prisma.demande.findUnique({
      where: { id },
    });
  }

  async create(data: Prisma.DemandeCreateInput): Promise<Demande> {
    return this.prisma.demande.create({ data });
  }

  async update(id: string, data: Prisma.DemandeUpdateInput): Promise<Demande> {
    return this.prisma.demande.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<Demande> {
    return this.prisma.demande.delete({
      where: { id },
    });
  }

  async count(): Promise<number> {
    return this.prisma.demande.count();
  }
}
