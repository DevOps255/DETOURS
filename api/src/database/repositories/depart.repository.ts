import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { Depart, Prisma } from "@prisma/client";

@Injectable()
export class DepartRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(where: Prisma.DepartWhereInput = {}): Promise<Depart[]> {
    return this.prisma.depart.findMany({
      where,
      include: {
        dest: true,
      },
      orderBy: { date: "asc" },
    });
  }

  async findWithReservations(where: Prisma.DepartWhereInput = {}) {
    const now = BigInt(Math.floor(Date.now() / 1000));
    return this.prisma.depart.findMany({
      where,
      include: {
        dest: true,
        reservations: {
          where: {
            OR: [
              { statut: "payee" },
              { AND: [{ statut: "en_attente" }, { expireLe: { gt: now } }] },
            ],
          },
        },
      },
      orderBy: { date: "asc" },
    });
  }

  async findById(id: number): Promise<Depart | null> {
    return this.prisma.depart.findUnique({
      where: { id },
      include: {
        dest: true,
        reservations: true,
      },
    });
  }

  async create(data: Prisma.DepartCreateInput): Promise<Depart> {
    return this.prisma.depart.create({ data });
  }

  async update(id: number, data: Prisma.DepartUpdateInput): Promise<Depart> {
    return this.prisma.depart.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Depart> {
    return this.prisma.depart.delete({
      where: { id },
    });
  }

  async count(): Promise<number> {
    return this.prisma.depart.count();
  }
}
