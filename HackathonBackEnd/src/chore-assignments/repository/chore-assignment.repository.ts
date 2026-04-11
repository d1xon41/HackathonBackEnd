import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Chore_Assignment, AssignmentStatus, Prisma } from '@prisma/client';

@Injectable()
export class ChoreAssignmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.Chore_AssignmentCreateInput): Promise<Chore_Assignment> {
    return this.prisma.chore_Assignment.create({ data });
  }

  async findById(id: string): Promise<Chore_Assignment | null> {
    return this.prisma.chore_Assignment.findUnique({
      where: { chore_assignment_id: id },
      include: { chore: true, user: true },
    });
  }

  async findByUser(userId: string): Promise<Chore_Assignment[]> {
    return this.prisma.chore_Assignment.findMany({
      where: { user_id: userId },
      include: { chore: { include: { tasks: true } } },
      orderBy: { chore_assignment_due_date: 'asc' },
    });
  }

  async findByChore(choreId: string): Promise<Chore_Assignment[]> {
    return this.prisma.chore_Assignment.findMany({
      where: { chore_id: choreId },
      include: { user: true },
    });
  }

  async findByStatus(status: AssignmentStatus): Promise<Chore_Assignment[]> {
    return this.prisma.chore_Assignment.findMany({
      where: { chore_assignment_status: status },
      include: { chore: true, user: true },
    });
  }

  async update(id: string, data: Prisma.Chore_AssignmentUpdateInput): Promise<Chore_Assignment> {
    return this.prisma.chore_Assignment.update({
      where: { chore_assignment_id: id },
      data,
    });
  }

  async delete(id: string): Promise<Chore_Assignment> {
    return this.prisma.chore_Assignment.delete({ where: { chore_assignment_id: id } });
  }
}
