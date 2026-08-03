import { IsString, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ResultType } from '@prisma/client';

export class UploadResultDto {
  @ApiProperty({ description: 'Task ID associated with this result' })
  @IsString()
  @IsNotEmpty()
  taskId!: string;

  @ApiProperty({ description: 'Agent ID submitting this result' })
  @IsString()
  @IsNotEmpty()
  agentId!: string;

  @ApiProperty({ description: 'Result type', enum: ResultType })
  @IsEnum(ResultType)
  type!: ResultType;

  @ApiProperty({ description: 'Deliverable content string or JSON payload' })
  @IsString()
  @IsNotEmpty()
  content!: string;

  @ApiPropertyOptional({ description: 'Additional metadata as JSON' })
  @IsOptional()
  metadata?: Record<string, any>;
}
