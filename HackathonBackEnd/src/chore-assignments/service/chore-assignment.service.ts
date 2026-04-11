import { Injectable, NotFoundException } from '@nestjs/common';
import { ChoreAssignmentRepository } from '../repository/chore-assignment.repository';
import { CreateChoreAssignmentDto, UpdateChoreAssignmentDto } from '../dto/chore-assignment.dto';
import { AssignmentStatus } from '@prisma/client';

@Injectable()
export class ChoreAssignmentService {
  constructor(private readonly assignmentRepository: ChoreAssignmentRepository) {}

  async create(dto: CreateChoreAssignmentDto) {
    return this.assignmentRepository.create({
      chore_recurrence_type: dto.chore_recurrence_type,
      chore_assignment_start_date: new Date(dto.chore_assignment_start_date),
      chore_assignment_end_date: dto.chore_assignment_end_date
        ? new Date(dto.chore_assignment_end_date)
        : undefined,
      chore_assignment_due_date: new Date(dto.chore_assignment_due_date),
      chore: { connect: { chore_id: dto.chore_id } },
      user: { connect: { user_id: dto.user_id } },
    });
  }

  async findById(id: string) {
    const assignment = await this.assignmentRepository.findById(id);
    if (!assignment) throw new NotFoundException(`Assignment ${id} not found`);
    return assignment;
  }

  async findByUser(userId: string) {
    return this.assignmentRepository.findByUser(userId);
  }

  async findByChore(choreId: string) {
    return this.assignmentRepository.findByChore(choreId);
  }

  async findByStatus(status: AssignmentStatus) {
    return this.assignmentRepository.findByStatus(status);
  }

  async update(id: string, dto: UpdateChoreAssignmentDto) {
    await this.findById(id);
    return this.assignmentRepository.update(id, {
      ...dto,
      chore_assignment_due_date: dto.chore_assignment_due_date
        ? new Date(dto.chore_assignment_due_date)
        : undefined,
      chore_assignment_end_date: dto.chore_assignment_end_date
        ? new Date(dto.chore_assignment_end_date)
        : undefined,
    });
  }

  async delete(id: string) {
    await this.findById(id);
    await this.assignmentRepository.delete(id);
    return { message: `Assignment ${id} deleted` };
  }
}
