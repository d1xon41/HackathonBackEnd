import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsInt, IsUUID, Min, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTaskDto {
  @IsUUID()
  @IsNotEmpty()
  chore_id!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  task_name!: string;

  @IsString()
  @IsOptional()
  task_description?: string;

  @IsString()
  @IsOptional()
  task_priority?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  task_points?: number;

  @IsBoolean()
  @IsOptional()
  task_is_optional?: boolean;

  @IsString()
  @IsOptional()
  task_image?: string;
}

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  task_name?: string;

  @IsString()
  @IsOptional()
  task_description?: string;

  @IsString()
  @IsOptional()
  task_priority?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  task_points?: number;

  @IsBoolean()
  @IsOptional()
  task_is_optional?: boolean;

  @IsString()
  @IsOptional()
  task_image?: string;
}
