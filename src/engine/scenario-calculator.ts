import {
  TemperatureScenarioDto,
  PressureScenarioDto,
} from '../simulation/dtos';

export class ScenarioCalculator {
  static temperature(time: number, scenario: TemperatureScenarioDto): number {
    if (time < scenario.riseTime) {
      return (
        scenario.start +
        (scenario.peak - scenario.start) * (time / scenario.riseTime)
      );
    }

    if (time < scenario.riseTime + scenario.holdTime) {
      return scenario.peak;
    }

    const fallT = time - scenario.riseTime - scenario.holdTime;
    if (fallT < scenario.fallTime) {
      return (
        scenario.peak -
        (scenario.peak - scenario.end) * (fallT / scenario.fallTime)
      );
    }

    return scenario.end;
  }

  static pressure(time: number, scenario: PressureScenarioDto): number {
    if (time < scenario.riseTime) {
      return (
        scenario.start +
        (scenario.peak - scenario.start) * (time / scenario.riseTime)
      );
    }

    if (time < scenario.riseTime + scenario.holdTime) {
      return scenario.peak;
    }

    const fallT = time - scenario.riseTime - scenario.holdTime;
    if (fallT < scenario.fallTime) {
      return (
        scenario.peak -
        (scenario.peak - scenario.end) * (fallT / scenario.fallTime)
      );
    }

    return scenario.end;
  }
}
