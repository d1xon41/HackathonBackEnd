import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Rewards, Prisma } from '@prisma/client';

@Injectable()
export class RewardRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.RewardsCreateInput): Promise<Rewards> {
    return this.prisma.rewards.create({ data });
  }

  async findById(id: string): Promise<Rewards | null> {
    return this.prisma.rewards.findUnique({ where: { reward_id: id } });
  }

  async findByGroup(groupId: string): Promise<Rewards[]> {
    return this.prisma.rewards.findMany({ where: { group_id: groupId } });
  }

  async update(id: string, data: Prisma.RewardsUpdateInput): Promise<Rewards> {
    return this.prisma.rewards.update({ where: { reward_id: id }, data });
  }

  async delete(id: string): Promise<Rewards> {
    return this.prisma.rewards.delete({ where: { reward_id: id } });
  }
}
