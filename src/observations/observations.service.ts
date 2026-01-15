import { Injectable } from '@nestjs/common';
import { ObservationRepository } from './repositories';
import { ObservationDto, ObservationsListDto } from './dtos';
import { Observation } from './entities';

@Injectable()
export class ObservationsService {
  constructor(private readonly observationRepository: ObservationRepository) {}

  findAll() {
    const observations = this.observationRepository.findAll();
    return new ObservationsListDto(
      observations.map((observation) => new ObservationDto(observation)),
    );
  }

  create(observations: Observation): void {
    this.observationRepository.create(observations);
  }

  clear(): void {
    this.observationRepository.clear();
  }
}
