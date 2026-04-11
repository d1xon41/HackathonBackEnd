import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { RedemptionRepository } from '../repository/redemption.repository';
import { RewardRepository } from '../../rewards/repository/reward.repository';
import { UserRepository } from '../../users/repository/user.repository';
import { CreateRedemptionDto } from '../dto/redemption.dto';

@Injectable()
export class RedemptionService {
  constructor(
    private readonly redemptionRepository: RedemptionRepository,
    private readonly rewardRepository: RewardRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async create(dto: CreateRedemptionDto) {
    const reward = await this.rewardRepository.findById(dto.reward_id);
    if (!reward) throw new NotFoundException(`Reward ${dto.reward_id} not found`);

    const user = await this.userRepository.findById(dto.user_id);
    if (!user) throw new NotFoundException(`User ${dto.user_id} not found`);

    if (user.user_points < reward.cost) {
      throw new ConflictException(
        `Insufficient points. Required: ${reward.cost}, available: ${user.user_points}`,
      );
    }

    // Deduct points and create redemption atomically
    await this.userRepository.decrementPoints(dto.user_id, reward.cost);

    return this.redemptionRepository.create({
      reward: { connect: { reward_id: dto.reward_id } },
      user: { connect: { user_id: dto.user_id } },
    });
  }

  async findById(id: string) {
    const redemption = await this.redemptionRepository.findById(id);
    if (!redemption) throw new NotFoundException(`Redemption ${id} not found`);
    return redemption;
  }

  async findByUser(userId: string) {
    return this.redemptionRepository.findByUser(userId);
  }

  async findByReward(rewardId: string) {
    return this.redemptionRepository.findByReward(rewardId);
  }
}
