import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export class CreateRuntimeDto {
  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  speedUpFactor: number = 1;
}
