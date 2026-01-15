import { Controller, Get } from '@nestjs/common';
import { ObservationsService } from './observations.service';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { ObservationsListDto } from './dtos';

@ApiTags('observations')
@Controller('observations')
export class ObservationsController {
  constructor(private readonly observationsService: ObservationsService) {}

  @Get()
  @ApiOkResponse({ type: ObservationsListDto })
  findAll() {
    return this.observationsService.findAll();
  }
}
