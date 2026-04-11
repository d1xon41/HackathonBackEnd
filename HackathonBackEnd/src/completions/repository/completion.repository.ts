import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Completions, Prisma } from '@prisma/client';

@Injectable()
export class CompletionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.CompletionsCreateInput): Promise<Completions> {
    return this.prisma.completions.create({ data });
  }

  async findById(id: string): Promise<Completions | null> {
    return this.prisma.completions.findUnique({
      where: { completion_id: id },
      include: { chore: true, user: true, approver: true },
    });
  }

  async findByUser(userId: string): Promise<Completions[]> {
    return this.prisma.completions.findMany({
      where: { user_id: userId },
      include: { chore: true },
      orderBy: { completed_at: 'desc' },
    });
  }

  async findByChore(choreId: string): Promise<Completions[]> {
    return this.prisma.completions.findMany({
      where: { chore_id: choreId },
      include: { user: true },
      orderBy: { completed_at: 'desc' },
    });
  }

  async findPendingVerification(): Promise<Completions[]> {
    return this.prisma.completions.findMany({
      where: { completion_verified: false },
      include: { chore: true, user: true },
      orderBy: { completed_at: 'asc' },
    });
  }

  async update(id: string, data: Prisma.CompletionsUpdateInput): Promise<Completions> {
    return this.prisma.completions.update({ where: { completion_id: id }, data });
  }

  async countRecentByUser(userId: string, since: Date): Promise<number> {
    return this.prisma.completions.count({
      where: {
        user_id: userId,
        completion_verified: true,
        completed_at: { gte: since },
      },
    });
  }
}
