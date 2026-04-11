import { IsUUID, IsNotEmpty } from 'class-validator';

export class CreateRedemptionDto {
  @IsUUID()
  @IsNotEmpty()
  reward_id!: string;

  @IsUUID()
  @IsNotEmpty()
  user_id!: string;
}
