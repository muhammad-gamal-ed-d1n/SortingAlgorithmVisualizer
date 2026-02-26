import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  algorithms: string[] = []

  addAlgorithm(alg: string) {
    this.algorithms.push(alg);
  }

  removeAlgorithm(id: number) {
    this.algorithms.splice(id, 1);
  }
}
