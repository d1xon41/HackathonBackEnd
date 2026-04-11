import { Injectable, NotFoundException } from '@nestjs/common';
import { ExpenseRepository } from '../repository/expense.repository';
import { CreateExpenseDto, UpdateExpenseDto } from '../dto/expense.dto';

@Injectable()
export class ExpenseService {
  constructor(private readonly expenseRepository: ExpenseRepository) {}

  async create(dto: CreateExpenseDto) {
    return this.expenseRepository.create({
      expense_title: dto.expense_title,
      expense_description: dto.expense_description,
      expense_amount: dto.expense_amount,
      expense_date: new Date(dto.expense_date),
      expense_category: dto.expense_category,
      expense_receipt: dto.expense_receipt,
      group: { connect: { group_id: dto.group_id } },
      creator: { connect: { user_id: dto.expense_created_by } },
    });
  }

  async findById(id: string) {
    const expense = await this.expenseRepository.findById(id);
    if (!expense) throw new NotFoundException(`Expense ${id} not found`);
    return expense;
  }

  async findByGroup(groupId: string) {
    return this.expenseRepository.findByGroup(groupId);
  }

  async update(id: string, dto: UpdateExpenseDto) {
    await this.findById(id);
    return this.expenseRepository.update(id, {
      ...dto,
      expense_date: dto.expense_date ? new Date(dto.expense_date) : undefined,
    });
  }

  async delete(id: string) {
    await this.findById(id);
    await this.expenseRepository.delete(id);
    return { message: `Expense ${id} deleted` };
  }
}
