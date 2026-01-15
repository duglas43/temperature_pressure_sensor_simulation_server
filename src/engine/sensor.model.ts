export class SensorModel {
  private filtered: number | null = null;

  constructor(
    private readonly params: {
      min: number;
      max: number;
      timeConstant: number;
      accuracy?: number;
      accuracyPercent?: number;
    },
  ) {}

  measure(real: number, dt: number): number {
    if (this.filtered === null) {
      this.filtered = real;
    }

    this.filtered += (real - this.filtered) * (dt / this.params.timeConstant);

    let error = 0;

    if (this.params.accuracy !== undefined) {
      error = this.random(-this.params.accuracy, this.params.accuracy);
    }

    if (this.params.accuracyPercent !== undefined) {
      const fs = this.params.max - this.params.min;
      error = this.random(
        -(fs * this.params.accuracyPercent) / 100,
        (fs * this.params.accuracyPercent) / 100,
      );
    }

    let value = this.filtered + error;
    value = Math.max(this.params.min, value);
    value = Math.min(this.params.max, value);

    return value;
  }

  private random(min: number, max: number): number {
    return min + Math.random() * (max - min);
  }
}
