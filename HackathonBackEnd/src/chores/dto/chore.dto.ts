import { IsString, IsNotEmpty, IsOptional, IsEnum, IsUUID, MaxLength } from 'class-validator';
import { RecurrenceType } from '@prisma/client';

export class CreateChoreDto {
  @IsUUID()
  @IsNotEmpty()
  chore_created_by!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  chore_name!: string;

  @IsString()
  @IsOptional()
  chore_description?: string;

  @IsString()
  @IsOptional()
  chore_category?: string;

  @IsEnum(RecurrenceType)
  @IsOptional()
  chore_recurrence_type?: RecurrenceType;
}

export class UpdateChoreDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  chore_name?: string;

  @IsString()
  @IsOptional()
  chore_description?: string;

  @IsString()
  @IsOptional()
  chore_category?: string;

  @IsEnum(RecurrenceType)
  @IsOptional()
  chore_recurrence_type?: RecurrenceType;
}
