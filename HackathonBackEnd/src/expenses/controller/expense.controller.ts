import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { ExpenseService } from '../service/expense.service';
import { CreateExpenseDto, UpdateExpenseDto } from '../dto/expense.dto';

@Controller('expenses')
export class ExpenseController {
  constructor(private readonly expenseService: ExpenseService) {}

  @Post()
  create(@Body() dto: CreateExpenseDto) {
    return this.expenseService.create(dto);
  }

  @Get()
  findByGroup(@Query('groupId') groupId: string) {
    return this.expenseService.findByGroup(groupId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.expenseService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateExpenseDto) {
    return this.expenseService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.expenseService.delete(id);
  }
}
