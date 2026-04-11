import { IsString, IsNotEmpty, IsOptional, IsUUID, IsInt, Min, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateRewardDto {
  @IsUUID()
  @IsNotEmpty()
  group_id!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  reward_title!: string;

  @IsInt()
  @Min(1)
  @Type(() => Number)
  cost!: number;
}

export class UpdateRewardDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  reward_title?: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  cost?: number;
}
