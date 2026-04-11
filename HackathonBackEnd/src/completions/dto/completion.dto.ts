import { IsUUID, IsNotEmpty, IsBoolean } from 'class-validator';

export class CreateCompletionDto {
  @IsUUID()
  @IsNotEmpty()
  chore_id!: string;

  @IsUUID()
  @IsNotEmpty()
  user_id!: string;
}

export class VerifyCompletionDto {
  @IsUUID()
  @IsNotEmpty()
  approved_id!: string;

  @IsBoolean()
  completion_verified!: boolean;
}
