import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {

  array = signal<number[]>([4,2,3,5,7,3,1]);
  algorithms = signal<string[]>([])


  addAlgorithm(alg: string) {
    this.algorithms.update(algs => [...algs, alg])
  }

  removeAlgorithm(id: number) {
    this.algorithms.update(algs => {
      const newAlgs = algs.splice(id, 1);
      return newAlgs;
    });
  }

  setArray(array: number[]) {
    this.array.set(array);
  }
}
