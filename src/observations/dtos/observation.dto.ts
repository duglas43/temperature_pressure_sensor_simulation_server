import { ApiProperty } from '@nestjs/swagger';
import { Observation } from '../entities';

export class ObservationDto {
  @ApiProperty()
  time: number;

  constructor(model: Observation | ObservationDto) {
    this.time = model.time;
  }
}
