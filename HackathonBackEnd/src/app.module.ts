import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { PrismaModule } from './prisma/prisma.module';
import { FirebaseModule } from './firebase/firebase.module';
import { FirebaseAuthGuard } from './auth/firebase-auth.guard';
import { UsersModule } from './users/user.module';
import { GroupsModule } from './groups/group.module';
import { ChoresModule } from './chores/chore.module';
import { TasksModule } from './tasks/task.module';
import { ChoreAssignmentsModule } from './chore-assignments/chore-assignment.module';
import { CompletionsModule } from './completions/completion.module';
import { ExpensesModule } from './expenses/expense.module';
import { RewardsModule } from './rewards/reward.module';
import { RedemptionsModule } from './redemptions/redemption.module';
@Module({
  imports: [
    PrismaModule,
    FirebaseModule,
    UsersModule,
    GroupsModule,
    ChoresModule,
    TasksModule,
    ChoreAssignmentsModule,
    CompletionsModule,
    ExpensesModule,
    RewardsModule,
    RedemptionsModule,
  ],
  providers: [
    // FirebaseAuthGuard applied globally — all routes require a valid Firebase token
    // Use @Public() decorator on any route to opt out
    {
      provide: APP_GUARD,
      useClass: FirebaseAuthGuard,
    },
  ],
})
export class AppModule {}
