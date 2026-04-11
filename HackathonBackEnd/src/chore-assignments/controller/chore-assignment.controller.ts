import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { ChoreAssignmentService } from '../service/chore-assignment.service';
import { CreateChoreAssignmentDto, UpdateChoreAssignmentDto } from '../dto/chore-assignment.dto';
import { AssignmentStatus } from '@prisma/client';

@Controller('chore-assignments')
export class ChoreAssignmentController {
  constructor(private readonly assignmentService: ChoreAssignmentService) {}

  @Post()
  create(@Body() dto: CreateChoreAssignmentDto) {
    return this.assignmentService.create(dto);
  }

  @Get()
  findAll(
    @Query('userId') userId?: string,
    @Query('choreId') choreId?: string,
    @Query('status') status?: AssignmentStatus,
  ) {
    if (userId) return this.assignmentService.findByUser(userId);
    if (choreId) return this.assignmentService.findByChore(choreId);
    if (status) return this.assignmentService.findByStatus(status);
    return [];
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.assignmentService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateChoreAssignmentDto) {
    return this.assignmentService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.assignmentService.delete(id);
  }
}
