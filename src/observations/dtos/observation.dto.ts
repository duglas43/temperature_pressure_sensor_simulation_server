import { ApiProperty } from '@nestjs/swagger';
import { Observation } from '../entities';

export class ObservationDto {
  @ApiProperty()
  time: number;

  @ApiProperty()
  temperatureReal: number;

  @ApiProperty()
  temperatureMeasured: number;

  @ApiProperty()
  pressureReal: number;

  @ApiProperty()
  pressureMeasured: number;

  constructor(model: Observation | ObservationDto) {
    this.time = model.time;
    this.temperatureReal = model.temperatureReal;
    this.temperatureMeasured = model.temperatureMeasured;
    this.pressureReal = model.pressureReal;
    this.pressureMeasured = model.pressureMeasured;
  }
}
