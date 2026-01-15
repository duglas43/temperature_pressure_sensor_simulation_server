import { PressureSensorsEnum } from '../enums';

export interface PressureSensorParams {
  min: number;
  max: number;
  accuracyPercent: number;
  timeConstant: number;
}

export const PressureSensorParamsMap: Record<
  PressureSensorsEnum,
  PressureSensorParams
> = {
  [PressureSensorsEnum.WIKA_S10_0_10_BAR]: {
    min: 0,
    max: 10,
    accuracyPercent: 0.5,
    timeConstant: 2,
  },

  [PressureSensorsEnum.ENDRESS_PMP21_0_16_BAR]: {
    min: 0,
    max: 16,
    accuracyPercent: 0.3,
    timeConstant: 3,
  },
};
