import { IsEnum, IsNotEmpty, IsString, MinLength, MaxLength, Matches } from 'class-validator';
import { UserRole } from '@prisma/client';

export class RegisterUserDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  user_fname!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  user_lname!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(30)
  @Matches(/^[a-zA-Z0-9_]+$/, {
    message: 'Username can only contain letters, numbers, and underscores',
  })
  user_username!: string;

  @IsEnum(UserRole, { message: 'Role must be either "parent" or "student"' })
  user_role!: UserRole;
}

// Keep CreateUserDto as alias for backward compat
export { RegisterUserDto as CreateUserDto };
