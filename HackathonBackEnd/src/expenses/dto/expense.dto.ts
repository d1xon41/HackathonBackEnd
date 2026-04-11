import { IsString, IsNotEmpty, IsOptional, IsUUID, IsDateString, IsNumber, Min, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateExpenseDto {
  @IsUUID()
  @IsNotEmpty()
  group_id!: string;

  @IsUUID()
  @IsNotEmpty()
  expense_created_by!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  expense_title!: string;

  @IsString()
  @IsOptional()
  expense_description?: string;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  expense_amount!: number;

  @IsDateString()
  expense_date!: string;

  @IsString()
  @IsOptional()
  expense_category?: string;

  @IsString()
  @IsOptional()
  expense_receipt?: string;
}

export class UpdateExpenseDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  expense_title?: string;

  @IsString()
  @IsOptional()
  expense_description?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  expense_amount?: number;

  @IsDateString()
  @IsOptional()
  expense_date?: string;

  @IsString()
  @IsOptional()
  expense_category?: string;

  @IsString()
  @IsOptional()
  expense_receipt?: string;
}
