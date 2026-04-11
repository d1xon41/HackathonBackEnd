import { Injectable, NotFoundException } from '@nestjs/common';
import { CompletionRepository } from '../repository/completion.repository';
import { UserRepository } from '../../users/repository/user.repository';
import { CreateCompletionDto, VerifyCompletionDto } from '../dto/completion.dto';

const XP_PER_COMPLETION = 10;

@Injectable()
export class CompletionService {
  constructor(
    private readonly completionRepository: CompletionRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async create(dto: CreateCompletionDto) {
    return this.completionRepository.create({
      chore: { connect: { chore_id: dto.chore_id } },
      user: { connect: { user_id: dto.user_id } },
    });
  }

  async findById(id: string) {
    const completion = await this.completionRepository.findById(id);
    if (!completion) throw new NotFoundException(`Completion ${id} not found`);
    return completion;
  }

  async findByUser(userId: string) {
    return this.completionRepository.findByUser(userId);
  }

  async findByChore(choreId: string) {
    return this.completionRepository.findByChore(choreId);
  }

  async findPendingVerification() {
    return this.completionRepository.findPendingVerification();
  }

  async verify(id: string, dto: VerifyCompletionDto) {
    const completion = await this.findById(id);

    const updated = await this.completionRepository.update(id, {
      approver: { connect: { user_id: dto.approved_id } },
      completion_verified: dto.completion_verified,
    });

    // Award XP and update streak when a completion is verified
    if (dto.completion_verified && !completion.completion_verified) {
      await this.userRepository.incrementXp(completion.user_id, XP_PER_COMPLETION);
      await this.updateStreak(completion.user_id);
    }

    return updated;
  }

  private async updateStreak(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) return;

    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recentCount = await this.completionRepository.countRecentByUser(userId, oneDayAgo);

    if (recentCount > 0) {
      const newStreak = user.user_current_streak + 1;
      const longestStreak = Math.max(newStreak, user.longest_streak);
      await this.userRepository.updateStreak(userId, newStreak, longestStreak);
    }
  }
}
