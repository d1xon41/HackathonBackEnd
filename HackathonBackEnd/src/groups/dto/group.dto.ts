import { IsString, IsNotEmpty, IsOptional, IsEnum, MaxLength, IsUUID } from 'class-validator';
import { MembershipStatus } from '@prisma/client';

export class CreateGroupDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  group_name!: string;

  @IsString()
  @IsOptional()
  group_description?: string;

  @IsString()
  @IsOptional()
  timezone?: string;

  @IsUUID()
  @IsNotEmpty()
  group_created_by!: string;
}

export class UpdateGroupDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  group_name?: string;

  @IsString()
  @IsOptional()
  group_description?: string;

  @IsString()
  @IsOptional()
  timezone?: string;
}

export class AddMemberDto {
  @IsUUID()
  @IsNotEmpty()
  user_id!: string;

  @IsUUID()
  @IsOptional()
  invited_by?: string;
}

export class UpdateMembershipDto {
  @IsEnum(MembershipStatus)
  group_membership_status!: MembershipStatus;
}
