import { IsEnum, IsNotEmpty, IsOptional, IsUUID, IsDateString } from 'class-validator';
import { RecurrenceType, AssignmentStatus } from '@prisma/client';

export class CreateChoreAssignmentDto {
  @IsUUID()
  @IsNotEmpty()
  chore_id!: string;

  @IsUUID()
  @IsNotEmpty()
  user_id!: string;

  @IsEnum(RecurrenceType)
  @IsOptional()
  chore_recurrence_type?: RecurrenceType;

  @IsDateString()
  chore_assignment_start_date!: string;

  @IsDateString()
  @IsOptional()
  chore_assignment_end_date?: string;

  @IsDateString()
  chore_assignment_due_date!: string;
}

export class UpdateChoreAssignmentDto {
  @IsEnum(AssignmentStatus)
  @IsOptional()
  chore_assignment_status?: AssignmentStatus;

  @IsDateString()
  @IsOptional()
  chore_assignment_due_date?: string;

  @IsDateString()
  @IsOptional()
  chore_assignment_end_date?: string;
}
