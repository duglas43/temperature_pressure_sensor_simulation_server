import { Injectable } from '@nestjs/common';
import { CreateSimulationDto } from './dtos';
import { EngineService } from 'src/engine/engine.service';
import { RuntimeService } from 'src/runtime/runtime.service';
import { PressureSensorParamsMap, TemperatureSensorParamsMap } from './maps';
import { SimulationParams } from './entities';
import { ObservationsService } from 'src/observations/observations.service';

@Injectable()
export class SimulationService {
  private simulationParams: SimulationParams;
  constructor(
    private readonly engineService: EngineService,
    private readonly runtimeService: RuntimeService,
    private readonly observationsService: ObservationsService,
  ) {}

  create(createSimulationDto: CreateSimulationDto): void {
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
    this.simulationParams = simulationParams;
  }

  start(): void {
    if (!this.simulationParams) {
      throw new Error(
        'Simulation parameters not set. Please create a simulation first.',
      );
    }
    this.runtimeService.start();
    this.engineService.start(this.simulationParams);
  }

  stop(): void {
    this.runtimeService.stop();
    this.runtimeService.reset();
    this.observationsService.clear();
    this.engineService.clear();
  }

  pause(): void {
    this.runtimeService.pause();
    this.engineService.stop();
  }
}
