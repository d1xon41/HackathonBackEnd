import { Module } from '@nestjs/common';
import { RewardController } from './controller/reward.controller';
import { RewardService } from './service/reward.service';
import { RewardRepository } from './repository/reward.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [RewardController],
  providers: [RewardService, RewardRepository],
  exports: [RewardService, RewardRepository],
})
export class RewardsModule {}
