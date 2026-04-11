import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { chore, Prisma } from '@prisma/client';

@Injectable()
export class ChoreRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.choreCreateInput): Promise<chore> {
    return this.prisma.chore.create({ data });
  }

  async findById(choreId: string): Promise<chore | null> {
    return this.prisma.chore.findUnique({
      where: { chore_id: choreId },
      include: { tasks: true, assignments: true },
    });
  }

  async findAll(): Promise<chore[]> {
    return this.prisma.chore.findMany({
      orderBy: { chore_created_at: 'desc' },
      include: { tasks: true },
    });
  }

  async findByCreator(userId: string): Promise<chore[]> {
    return this.prisma.chore.findMany({
      where: { chore_created_by: userId },
      orderBy: { chore_created_at: 'desc' },
      include: { tasks: true },
    });
  }

  async update(choreId: string, data: Prisma.choreUpdateInput): Promise<chore> {
    return this.prisma.chore.update({ where: { chore_id: choreId }, data });
  }

  async delete(choreId: string): Promise<chore> {
    return this.prisma.chore.delete({ where: { chore_id: choreId } });
  }
}
