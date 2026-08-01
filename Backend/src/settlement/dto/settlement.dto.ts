import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReleaseSettlementDto {
  @ApiProperty({ description: 'Task ID to release settlement for' })
  @IsString()
  @IsNotEmpty()
  taskId!: string;
}
