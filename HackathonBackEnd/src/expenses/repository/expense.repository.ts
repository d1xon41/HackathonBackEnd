import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Expense, Prisma } from '@prisma/client';

@Injectable()
export class ExpenseRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.ExpenseCreateInput): Promise<Expense> {
    return this.prisma.expense.create({ data });
  }

  async findById(id: string): Promise<Expense | null> {
    return this.prisma.expense.findUnique({
      where: { expense_id: id },
      include: { creator: true },
    });
  }

  async findByGroup(groupId: string): Promise<Expense[]> {
    return this.prisma.expense.findMany({
      where: { group_id: groupId },
      include: { creator: true },
      orderBy: { expense_date: 'desc' },
    });
  }

  async update(id: string, data: Prisma.ExpenseUpdateInput): Promise<Expense> {
    return this.prisma.expense.update({ where: { expense_id: id }, data });
  }

  async delete(id: string): Promise<Expense> {
    return this.prisma.expense.delete({ where: { expense_id: id } });
  }
}
