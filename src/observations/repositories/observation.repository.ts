import { Observation } from '../entities';

export class ObservationRepository {
  private observations: Observation[] = [];

  public create(observation: Observation): void {
    this.observations.push(observation);
  }

  public findAll(): Observation[] {
    return this.observations;
  }

  public findByTime(time: number): Observation | undefined {
    return this.observations.find((obs) => obs.time === time);
  }

  public update(time: number, updatedObservation: Partial<Observation>): void {
    const index = this.observations.findIndex((obs) => obs.time === time);
    if (index !== -1) {
      this.observations[index] = {
        ...this.observations[index],
        ...updatedObservation,
      };
    }
  }

  public delete(time: number): void {
    this.observations = this.observations.filter((obs) => obs.time !== time);
  }

  public clear(): void {
    this.observations = [];
  }
}
