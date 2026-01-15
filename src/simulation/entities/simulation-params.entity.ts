import { PressureScenarioDto, TemperatureScenarioDto } from '../dtos';
import { PressureSensorParams, TemperatureSensorParams } from '../maps';

export class SimulationParams {
  temperatureScenario: TemperatureScenarioDto;
  pressureScenario: PressureScenarioDto;
  temperatureSensorParams: TemperatureSensorParams;
  pressureSensorParams: PressureSensorParams;

  public constructor(model: SimulationParams) {
    this.temperatureScenario = model.temperatureScenario;
    this.pressureScenario = model.pressureScenario;
    this.temperatureSensorParams = model.temperatureSensorParams;
    this.pressureSensorParams = model.pressureSensorParams;
  }
}
