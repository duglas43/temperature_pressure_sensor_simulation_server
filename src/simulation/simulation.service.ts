import { Injectable } from '@nestjs/common';
import { CreateSimulationDto } from './dtos';
import { EngineService } from 'src/engine/engine.service';
import { RuntimeService } from 'src/runtime/runtime.service';
import { PressureSensorParamsMap, TemperatureSensorParamsMap } from './maps';
import { SimulationParams } from './entities';

@Injectable()
export class SimulationService {
  constructor(
    private readonly engineService: EngineService,
    private readonly runtimeService: RuntimeService,
  ) {}

  start(createSimulationDto: CreateSimulationDto): void {
    this.runtimeService.create(createSimulationDto.runtime);
    const temperatureSensorParams =
      TemperatureSensorParamsMap[createSimulationDto.temperatureSensor];
    const pressureSensorParams =
      PressureSensorParamsMap[createSimulationDto.pressureSensor];
    const simulationParams = new SimulationParams({
      temperatureScenario: createSimulationDto.temperatureScenario,
      pressureScenario: createSimulationDto.pressureScenario,
      temperatureSensorParams,
      pressureSensorParams,
    });

    this.runtimeService.start();
    this.engineService.start(simulationParams);
  }

  stop(): void {
    this.runtimeService.stop();
    this.engineService.clear();
  }

  pause(): void {
    this.runtimeService.pause();
    this.engineService.stop();
  }
}
