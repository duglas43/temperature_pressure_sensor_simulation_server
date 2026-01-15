import { Controller, Patch, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateSimulationDto } from './dtos';
import { SimulationService } from './simulation.service';

@ApiTags('simulation')
@Controller('simulation')
export class SimulationController {
  constructor(private readonly simulationService: SimulationService) {}

  @Post('start')
  start(@Body() createSimulationDto: CreateSimulationDto): void {
    this.simulationService.start(createSimulationDto);
  }

  @Post('pause')
  pause(): void {
    this.simulationService.pause();
  }

  @Post('stop')
  stop(): void {
    this.simulationService.stop();
  }
}
