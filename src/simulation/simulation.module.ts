import { Module } from '@nestjs/common';
import { SimulationController } from './simulation.controller';
import { SimulationService } from './simulation.service';
import { EngineModule } from 'src/engine/engine.module';
import { RuntimeModule } from 'src/runtime/runtime.module';

@Module({
  controllers: [SimulationController],
  providers: [SimulationService],
  imports: [EngineModule, RuntimeModule],
})
export class SimulationModule {}
