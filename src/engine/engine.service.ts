import { Injectable } from '@nestjs/common';
import PQueue from 'p-queue';
import { ObservationsService } from 'src/observations/observations.service';
import { RuntimeService } from 'src/runtime/runtime.service';
import { SimulationParams } from 'src/simulation/entities';

@Injectable()
export class EngineService {
  private readonly STEP = 1000;
  private lastRealTs = Date.now();
  private simulatedDeltaAccumulator = 0;
  private running = false;
  private simulationParams: SimulationParams | null = null;

  public constructor(
    private readonly runtimeService: RuntimeService,
    private readonly observationService: ObservationsService,
    private readonly queue: PQueue,
  ) {}

  public start(simulationParams: SimulationParams) {
    if (this.running) return;
    this.running = true;
    this.lastRealTs = Date.now();
    this.simulationParams = simulationParams;
    this.enqueueTick();
  }
  public stop() {
    this.running = false;
    this.queue.clear();
  }
  public clear() {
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
    const runtime = this.runtimeService.getCurrent();
    if (!this.runtimeService.canTick()) return;

    const now = Date.now();
    const realDelta = now - this.lastRealTs;
    this.lastRealTs = now;

    const simulatedDelta = runtime.speedUpFactor * realDelta;
    this.simulatedDeltaAccumulator += simulatedDelta;

    while (this.simulatedDeltaAccumulator >= this.STEP) {
      await this.simulateStep();
      this.simulatedDeltaAccumulator -= this.STEP;
    }
  }

  private async simulateStep() {}
}
