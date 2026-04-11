import { Module } from '@nestjs/common';
import { CompletionController } from './controller/completion.controller';
import { CompletionService } from './service/completion.service';
import { CompletionRepository } from './repository/completion.repository';
import { PrismaModule } from '../prisma/prisma.module';
import { UsersModule } from '../users/user.module';

@Module({
  imports: [PrismaModule, UsersModule],
  controllers: [CompletionController],
  providers: [CompletionService, CompletionRepository],
  exports: [CompletionService],
})
export class CompletionsModule {}
