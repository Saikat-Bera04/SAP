import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsEnum,
  IsDateString,
  Min,
  Max,
  MaxLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AgentCategory, EscrowStatus } from '@prisma/client';

export class CreateTaskDto {
  @ApiProperty({ description: 'Task title' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title!: string;

  @ApiProperty({ description: 'Task description' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  description!: string;

  @ApiProperty({ description: 'Reward amount in XLM' })
  @IsNumber()
  @Min(10)
  @Max(100000)
  rewardXLM!: number;

  @ApiProperty({ description: 'Deadline' })
  @IsDateString()
  deadline!: string;

  @ApiProperty({ description: 'Task category', enum: AgentCategory })
  @IsEnum(AgentCategory)
  category!: AgentCategory;

  @ApiPropertyOptional({ description: 'Whether verification is required', default: true })
  @IsOptional()
  @IsBoolean()
  verificationRequired?: boolean;

  @ApiPropertyOptional({ description: 'Additional metadata' })
  @IsOptional()
  metadata?: Record<string, any>;
}

export class UpdateTaskDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(200)
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;

  @ApiPropertyOptional({ enum: EscrowStatus })
  @IsOptional()
  @IsEnum(EscrowStatus)
  escrowStatus?: EscrowStatus;

  @ApiPropertyOptional({ description: 'Worker agent ID to assign' })
  @IsOptional()
  @IsString()
  workerId?: string;

  @ApiPropertyOptional({ description: 'Verifier agent ID to assign' })
  @IsOptional()
  @IsString()
  verifierId?: string;
}

export class QueryTaskDto {
  @ApiPropertyOptional({ enum: EscrowStatus })
  @IsOptional()
  @IsEnum(EscrowStatus)
  status?: EscrowStatus;

  @ApiPropertyOptional({ enum: AgentCategory })
  @IsOptional()
  @IsEnum(AgentCategory)
  category?: AgentCategory;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  page?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  limit?: number;
}
