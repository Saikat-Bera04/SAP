import { IsString, IsNotEmpty, IsNumber, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEscrowDto {
  @ApiProperty({ description: 'Task ID to create escrow for' })
  @IsString()
  @IsNotEmpty()
  taskId!: string;

  @ApiProperty({ description: 'Amount to lock in XLM' })
  @IsNumber()
  @Min(10)
  @Max(100000)
  amount!: number;
}

export class RefundEscrowDto {
  @ApiProperty({ description: 'Escrow ID to refund' })
  @IsString()
  @IsNotEmpty()
  escrowId!: string;
}
