import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { Prisma, Reservation } from "@prisma/client";

@Injectable()
export class ReservationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(where: Prisma.ReservationWhereInput = {}): Promise<any[]> {
    return this.prisma.reservation.findMany({
      where,
      include: {
        depart: {
          include: {
            dest: true,
          },
        },
      },
      orderBy: { expireLe: "desc" },
    });
  }

  async findById(id: string): Promise<any | null> {
    return this.prisma.reservation.findUnique({
      where: { id },
      include: {
        depart: {
          include: {
            dest: true,
          },
        },
      },
    });
  }

  async create(data: Prisma.ReservationCreateInput): Promise<Reservation> {
    return this.prisma.reservation.create({ data });
  }

  async update(id: string, data: Prisma.ReservationUpdateInput): Promise<Reservation> {
    return this.prisma.reservation.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<Reservation> {
    return this.prisma.reservation.delete({
      where: { id },
    });
  }

  async count(where: Prisma.ReservationWhereInput = {}): Promise<number> {
    return this.prisma.reservation.count({ where });
  }

  async aggregateTotalRevenue(): Promise<number> {
    const paid = await this.prisma.reservation.findMany({
      where: { statut: "payee" },
      select: { total: true },
    });
    return paid.reduce((sum, item) => sum + item.total, 0);
  }
}
