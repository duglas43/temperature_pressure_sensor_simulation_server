export class Observation {
  time: number;

  public constructor(model: Partial<Observation>) {
    this.time = model.time;
  }
}
