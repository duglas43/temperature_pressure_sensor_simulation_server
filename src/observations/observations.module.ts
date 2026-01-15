import { Module } from '@nestjs/common';
import { ObservationsService } from './observations.service';
import { ObservationsController } from './observations.controller';
import { ObservationRepository } from './repositories';

@Module({
  controllers: [ObservationsController],
  providers: [ObservationsService, ObservationRepository],
  exports: [ObservationsService, ObservationRepository],
})
export class ObservationsModule {}
