import { Injectable, NotFoundException } from '@nestjs/common';
import { ChoreRepository } from '../repository/chore.repository';
import { CreateChoreDto, UpdateChoreDto } from '../dto/chore.dto';

@Injectable()
export class ChoreService {
  constructor(private readonly choreRepository: ChoreRepository) {}

  async create(dto: CreateChoreDto) {
    return this.choreRepository.create({
      chore_name: dto.chore_name,
      chore_description: dto.chore_description,
      chore_category: dto.chore_category,
      chore_recurrence_type: dto.chore_recurrence_type,
      creator: { connect: { user_id: dto.chore_created_by } },
    });
  }

  async findAll() {
    return this.choreRepository.findAll();
  }

  async findById(choreId: string) {
    const chore = await this.choreRepository.findById(choreId);
    if (!chore) throw new NotFoundException(`Chore ${choreId} not found`);
    return chore;
  }

  async findByCreator(userId: string) {
    return this.choreRepository.findByCreator(userId);
  }

  async update(choreId: string, dto: UpdateChoreDto) {
    await this.findById(choreId);
    return this.choreRepository.update(choreId, dto);
  }

  async delete(choreId: string) {
    await this.findById(choreId);
    await this.choreRepository.delete(choreId);
    return { message: `Chore ${choreId} deleted` };
  }
}
