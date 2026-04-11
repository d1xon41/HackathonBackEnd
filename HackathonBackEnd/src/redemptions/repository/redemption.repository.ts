import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Redemption, Prisma } from '@prisma/client';

@Injectable()
export class RedemptionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.RedemptionCreateInput): Promise<Redemption> {
    return this.prisma.redemption.create({ data, include: { reward: true, user: true } });
  }

  async findById(id: string): Promise<Redemption | null> {
    return this.prisma.redemption.findUnique({
      where: { redemption_id: id },
      include: { reward: true, user: true },
    });
  }

  async findByUser(userId: string): Promise<Redemption[]> {
    return this.prisma.redemption.findMany({
      where: { user_id: userId },
      include: { reward: true },
      orderBy: { redeemed: 'desc' },
    });
  }

  async findByReward(rewardId: string): Promise<Redemption[]> {
    return this.prisma.redemption.findMany({
      where: { reward_id: rewardId },
      include: { user: true },
      orderBy: { redeemed: 'desc' },
    });
  }
}
