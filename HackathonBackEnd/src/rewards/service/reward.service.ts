import { Injectable, NotFoundException } from '@nestjs/common';
import { RewardRepository } from '../repository/reward.repository';
import { CreateRewardDto, UpdateRewardDto } from '../dto/reward.dto';

@Injectable()
export class RewardService {
  constructor(private readonly rewardRepository: RewardRepository) {}

  async create(dto: CreateRewardDto) {
    return this.rewardRepository.create({
      reward_title: dto.reward_title,
      cost: dto.cost,
      group: { connect: { group_id: dto.group_id } },
    });
  }

  async findById(id: string) {
    const reward = await this.rewardRepository.findById(id);
    if (!reward) throw new NotFoundException(`Reward ${id} not found`);
    return reward;
  }

  async findByGroup(groupId: string) {
    return this.rewardRepository.findByGroup(groupId);
  }

  async update(id: string, dto: UpdateRewardDto) {
    await this.findById(id);
    return this.rewardRepository.update(id, dto);
  }

  async delete(id: string) {
    await this.findById(id);
    await this.rewardRepository.delete(id);
    return { message: `Reward ${id} deleted` };
  }
}
