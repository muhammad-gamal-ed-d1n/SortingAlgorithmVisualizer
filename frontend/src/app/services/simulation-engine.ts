import { effect, Injectable, signal } from '@angular/core';
import { ConfigService } from './config-service';

@Injectable({
  providedIn: 'root',
})
export class SimulationEngine {
  array = signal<number[]>([]);
  algorithms = signal<string[]>([]);

  constructor(private configService: ConfigService) {
    effect(()=>{
      this.algorithms.set(configService.algorithms);
      this.array.set(configService.array);      
    })
  }
}
