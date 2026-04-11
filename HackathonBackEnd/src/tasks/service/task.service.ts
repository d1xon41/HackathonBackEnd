import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskRepository } from '../repository/task.repository';
import { CreateTaskDto, UpdateTaskDto } from '../dto/task.dto';

@Injectable()
export class TaskService {
  constructor(private readonly taskRepository: TaskRepository) {}

  async create(dto: CreateTaskDto) {
    return this.taskRepository.create({
      task_name: dto.task_name,
      task_description: dto.task_description,
      task_priority: dto.task_priority,
      task_points: dto.task_points,
      task_is_optional: dto.task_is_optional,
      task_image: dto.task_image,
      chore: { connect: { chore_id: dto.chore_id } },
    });
  }

  async findById(taskId: string) {
    const task = await this.taskRepository.findById(taskId);
    if (!task) throw new NotFoundException(`Task ${taskId} not found`);
    return task;
  }

  async findByChore(choreId: string) {
    return this.taskRepository.findByChore(choreId);
  }

  async update(taskId: string, dto: UpdateTaskDto) {
    await this.findById(taskId);
    return this.taskRepository.update(taskId, dto);
  }

  async delete(taskId: string) {
    await this.findById(taskId);
    await this.taskRepository.delete(taskId);
    return { message: `Task ${taskId} deleted` };
  }
}
