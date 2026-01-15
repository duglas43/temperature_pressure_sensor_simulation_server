import { Injectable } from '@nestjs/common';
import PQueue from 'p-queue';
import { Observation } from 'src/observations/entities';
import { ObservationsService } from 'src/observations/observations.service';
import { RuntimeService } from 'src/runtime/runtime.service';
import { SimulationParams } from 'src/simulation/entities';
import { SensorModel } from './sensor.model';
import { ScenarioCalculator } from './scenario-calculator';

@Injectable()
export class EngineService {
  private readonly STEP = 1000;
  private lastRealTs = Date.now();
  private simulatedDeltaAccumulator = 0;
  private running = false;
  private simulationParams: SimulationParams | null = null;

  private temperatureSensor: SensorModel;
  private pressureSensor: SensorModel;

  constructor(
    private readonly runtimeService: RuntimeService,
    private readonly observationService: ObservationsService,
    private readonly queue: PQueue,
  ) {}

  start(simulationParams: SimulationParams) {
    if (this.running) return;

    this.running = true;
    this.lastRealTs = Date.now();
    this.simulationParams = simulationParams;

    this.temperatureSensor = new SensorModel(
      simulationParams.temperatureSensorParams,
    );

    this.pressureSensor = new SensorModel(
      simulationParams.pressureSensorParams,
    );

    this.enqueueTick();
  }

  stop() {
    this.running = false;
    this.queue.clear();
  }

  clear() {
    this.running = false;
    this.queue.clear();
    this.simulatedDeltaAccumulator = 0;
    this.lastRealTs = Date.now();
    this.simulationParams = null;
  }

  private enqueueTick() {
    if (!this.running) return;

    this.queue.add(async () => {
      await this.tick();
      this.enqueueTick();
    });
  }

  private async tick() {
    if (!this.runtimeService.canTick()) return;

    const now = Date.now();
    const realDelta = now - this.lastRealTs;
    this.lastRealTs = now;

    const runtime = this.runtimeService.getCurrent();
    const simulatedDelta = runtime.speedUpFactor * realDelta;
    this.simulatedDeltaAccumulator += simulatedDelta;

    while (this.simulatedDeltaAccumulator >= this.STEP) {
      await this.simulateStep();
      this.simulatedDeltaAccumulator -= this.STEP;
    }
  }

  private async simulateStep() {
    if (!this.simulationParams) return;

    const t = this.runtimeService.getCurrent().currentTime;
    const dt = this.STEP / 1000;

    const temperatureReal = ScenarioCalculator.temperature(
      t / 1000,
      this.simulationParams.temperatureScenario,
    );

    const pressureReal = ScenarioCalculator.pressure(
      t / 1000,
      this.simulationParams.pressureScenario,
    );

    const temperatureMeasured = this.temperatureSensor.measure(
      temperatureReal,
      dt,
    );

    const pressureMeasured = this.pressureSensor.measure(pressureReal, dt);

    const observation: Observation = {
      time: t,
      temperatureReal,
      temperatureMeasured,
      pressureReal,
      pressureMeasured,
    };

    this.observationService.create(observation);
    this.runtimeService.step(this.STEP);
  }
}
