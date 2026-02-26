import { Component, effect, signal } from '@angular/core';
import { ConfigService } from '../../services/config-service';
import { SimulationEngine } from '../../services/simulation-engine';

@Component({
  selector: 'app-visualizer',
  imports: [],
  templateUrl: './visualizer.html',
  styleUrl: './visualizer.css',
})
export class Visualizer {
  array = signal<number[]>([]);
  algorithms = signal<string[]>([]);

  constructor(private simulationEngine: SimulationEngine) {
    effect(() => {
      this.algorithms.set(simulationEngine.algorithms());
      this.array.set(simulationEngine.array())
    })
  }
}
