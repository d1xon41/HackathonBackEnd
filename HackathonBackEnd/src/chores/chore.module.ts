import { Module } from '@nestjs/common';
import { ChoreController } from './controller/chore.controller';
import { ChoreService } from './service/chore.service';
import { ChoreRepository } from './repository/chore.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ChoreController],
  providers: [ChoreService, ChoreRepository],
  exports: [ChoreService, ChoreRepository],
})
export class ChoresModule {}
