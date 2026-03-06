import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {

  array = signal<number[]>([4, 2, 3, 5, 7, 3, 1]);
  algorithms = signal<string[]>([])
  mode = signal<string>('Visualize');
  speed = signal(100);

  addAlgorithm(alg: string) {
    this.algorithms.update(algs => [...algs, alg])
  }

  removeAlgorithm(id: number) {
    this.algorithms.update(algs => algs.filter((_, index) => index !== id));
  }

  setArray(array: number[]) {
    this.array.set(array);
  }

  toggleMode() {
    this.algorithms.set([]);
    if (this.mode() === 'Visualize') {
      this.mode.set('Compare');
    } else {
      this.mode.set('Visualize');
    }
  }

  setSpeed(value: number) {
    this.speed.set(value);
  }
}
