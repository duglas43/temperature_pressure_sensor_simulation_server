import { ApiProperty } from '@nestjs/swagger';
import { ObservationDto } from './observation.dto';

export class ObservationsListDto {
  @ApiProperty({ type: [ObservationDto] })
  data: ObservationDto[];

  constructor(data: ObservationDto[]) {
    this.data = data;
  }
}
