import { CreateRuntimeDto } from 'src/runtime/dtos';
import { IsEnum, IsInt, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { PressureSensorsEnum, TemperatureSensorsEnum } from '../enums';

export class TemperatureScenarioDto {
  @ApiProperty({ example: 100 })
  @IsInt()
  public start: number;

  @ApiProperty({ example: 180 })
  @IsInt()
  public peak: number;

  @ApiProperty({ example: 120 })
  @IsInt()
  public end: number;

  @ApiProperty({ example: 60 })
  @IsInt()
  public riseTime: number;

  @ApiProperty({ example: 180 })
  @IsInt()
  public holdTime: number;

  @ApiProperty({ example: 60 })
  @IsInt()
  public fallTime: number;
}

export class PressureScenarioDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  public start: number;

  @ApiProperty({ example: 8 })
  @IsInt()
  public peak: number;

  @ApiProperty({ example: 2 })
  @IsInt()
  public end: number;

  @ApiProperty({ example: 60 })
  @IsInt()
  public riseTime: number;

  @ApiProperty({ example: 180 })
  @IsInt()
  public holdTime: number;

  @ApiProperty({ example: 60 })
  @IsInt()
  public fallTime: number;
}

export class CreateSimulationDto {
  @ApiProperty()
  @ValidateNested()
  @Type(() => CreateRuntimeDto)
  runtime: CreateRuntimeDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => TemperatureScenarioDto)
  temperatureScenario: TemperatureScenarioDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => PressureScenarioDto)
  pressureScenario: PressureScenarioDto;

  @ApiProperty({
    enum: TemperatureSensorsEnum,
    example: TemperatureSensorsEnum.WIKA_TC10_TYPE_K,
  })
  @IsEnum(TemperatureSensorsEnum)
  temperatureSensor: TemperatureSensorsEnum;

  @ApiProperty({
    enum: PressureSensorsEnum,
    example: PressureSensorsEnum.WIKA_S10_0_10_BAR,
  })
  @IsEnum(PressureSensorsEnum)
  pressureSensor: PressureSensorsEnum;
}
