import { Module } from '@nestjs/common';
import { ChoreAssignmentController } from './controller/chore-assignment.controller';
import { ChoreAssignmentService } from './service/chore-assignment.service';
import { ChoreAssignmentRepository } from './repository/chore-assignment.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ChoreAssignmentController],
  providers: [ChoreAssignmentService, ChoreAssignmentRepository],
  exports: [ChoreAssignmentService, ChoreAssignmentRepository],
})
export class ChoreAssignmentsModule {}
