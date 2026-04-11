import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Task, Prisma } from '@prisma/client';

@Injectable()
export class TaskRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.TaskCreateInput): Promise<Task> {
    return this.prisma.task.create({ data });
  }

  async findById(taskId: string): Promise<Task | null> {
    return this.prisma.task.findUnique({ where: { task_id: taskId } });
  }

  async findByChore(choreId: string): Promise<Task[]> {
    return this.prisma.task.findMany({
      where: { chore_id: choreId },
      orderBy: { task_created_at: 'asc' },
    });
  }

  async update(taskId: string, data: Prisma.TaskUpdateInput): Promise<Task> {
    return this.prisma.task.update({ where: { task_id: taskId }, data });
  }

  async delete(taskId: string): Promise<Task> {
    return this.prisma.task.delete({ where: { task_id: taskId } });
  }
}
