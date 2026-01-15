import { TemperatureSensorsEnum } from '../enums';

export interface TemperatureSensorParams {
  min: number;
  max: number;
  accuracy: number;
  timeConstant: number;
}

export const TemperatureSensorParamsMap: Record<
  TemperatureSensorsEnum,
  TemperatureSensorParams
> = {
  [TemperatureSensorsEnum.WIKA_TC10_TYPE_K]: {
    min: -50,
    max: 400,
    accuracy: 1.5,
    timeConstant: 8,
  },

  [TemperatureSensorsEnum.ENDRESS_TMR31_PT100]: {
    min: -40,
    max: 250,
    accuracy: 0.3,
    timeConstant: 5,
  },
};
