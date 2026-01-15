export class Observation {
  time: number;
  temperatureReal: number;
  temperatureMeasured: number;
  pressureReal: number;
  pressureMeasured: number;

  public constructor(model: Observation) {
    this.time = model.time;
    this.temperatureReal = model.temperatureReal;
    this.temperatureMeasured = model.temperatureMeasured;
    this.pressureReal = model.pressureReal;
    this.pressureMeasured = model.pressureMeasured;
  }
}
