import { Component, effect, signal } from '@angular/core';
import { ConfigService } from '../../services/config-service';
import { SimulationEngine } from '../../services/simulation-engine';
import { Step } from '../../model/step';

@Component({
  selector: 'app-visualizer',
  imports: [],
  templateUrl: './visualizer.html',
  styleUrl: './visualizer.css',
})
export class Visualizer {
  array: number[];
  algmap = new Map<string, number[]>();
  algorithms: string[];
  i = 0;

  constructor(private configService: ConfigService, private simulationEngine: SimulationEngine) {

    this.array = configService.array();
    this.algorithms = configService.algorithms()

    effect(() => {
      this.array = configService.array();

      for (const alg of this.algorithms) {
        this.algmap.set(alg, [...this.array]);
      }
    })

    effect(() => {
      const step = this.simulationEngine.currentStep();
      if (!step) return;
      this.handleStep(step);
    })

    effect(() => {
      this.algorithms = configService.algorithms();
      for (const alg of this.algorithms) {
        if (!this.algmap.has(alg)) {
          this.algmap.set(alg, [...this.array]);
        }
      }

      for (const alg of this.algmap.keys()) {
        if (!this.algorithms.includes(alg)) {
          this.algmap.delete(alg);
        }
      }
    })
  }

  handleStep(step: Step) {
    const arr = this.algmap.get(step.algorithm);

    if (!arr) return;

    if (step.algorithm === "Heap") {
      console.log(step);
      
    }

    switch (step.type) {
      case "COPY":
        arr[step.to] = arr[step.from];
        break;
      case "PUT":
        arr[step.to] = step.value;
        break;
      case "SWAP":
        [arr[step.to], arr[step.from]] = [arr[step.from], arr[step.to]];
        break;
      default:
        // console.log(`Algorithm: ${step.algorithm}\nType: ${step.type}\nArray: ${arr}`);
        
        break;
    }
  }

  start() {
    this.simulationEngine.startSimulation();
  }
}
