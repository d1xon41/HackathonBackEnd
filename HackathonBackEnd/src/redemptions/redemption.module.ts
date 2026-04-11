import { Module } from '@nestjs/common';
import { RedemptionController } from './controller/redemption.controller';
import { RedemptionService } from './service/redemption.service';
import { RedemptionRepository } from './repository/redemption.repository';
import { PrismaModule } from '../prisma/prisma.module';
import { RewardsModule } from '../rewards/reward.module';
import { UsersModule } from '../users/user.module';

@Module({
  imports: [PrismaModule, RewardsModule, UsersModule],
  controllers: [RedemptionController],
  providers: [RedemptionService, RedemptionRepository],
  exports: [RedemptionService],
})
export class RedemptionsModule {}
