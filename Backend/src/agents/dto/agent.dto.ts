import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsArray,
  IsNumber,
  IsUrl,
  Min,
  Max,
  MaxLength,
  ArrayMaxSize,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AgentCategory, AIType } from '@prisma/client';

export class CreateAgentDto {
  @ApiProperty({ description: 'Agent name' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @ApiPropertyOptional({ description: 'Agent avatar URL' })
  @IsOptional()
  @IsUrl()
  avatar?: string;

  @ApiPropertyOptional({ description: 'Agent description' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiProperty({ description: 'Agent category', enum: AgentCategory })
  @IsEnum(AgentCategory)
  category!: AgentCategory;

  @ApiPropertyOptional({ description: 'AI type', enum: AIType })
  @IsOptional()
  @IsEnum(AIType)
  aiType?: AIType;

  @ApiProperty({ description: 'Agent capabilities', type: [String] })
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20)
  capabilities!: string[];

  @ApiPropertyOptional({ description: 'Agent experience description' })
  @IsOptional()
  @IsString()
  experience?: string;

  @ApiProperty({ description: 'Price per task in XLM' })
  @IsNumber()
  @Min(0)
  pricePerTask!: number;
}

export class UpdateAgentDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUrl()
  avatar?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiPropertyOptional({ enum: AgentCategory })
  @IsOptional()
  @IsEnum(AgentCategory)
  category?: AgentCategory;

  @ApiPropertyOptional({ enum: AIType })
  @IsOptional()
  @IsEnum(AIType)
  aiType?: AIType;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20)
  capabilities?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  experience?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  pricePerTask?: number;
}

export class QueryAgentDto {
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
  @IsString()
  status?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  page?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  limit?: number;
}
