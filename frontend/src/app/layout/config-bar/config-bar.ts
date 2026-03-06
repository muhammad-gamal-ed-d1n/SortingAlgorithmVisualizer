import { CommonModule } from '@angular/common';
import { Component, effect } from '@angular/core';
import { ConfigService } from '../../services/config-service';

@Component({
  selector: 'app-config-bar',
  imports: [CommonModule],
  templateUrl: './config-bar.html',
  styleUrl: './config-bar.css',
})
export class ConfigBar {
  algorithms = ['Selection', 'Insertion', 'Bubble', 'Merge', 'Heap', 'Quick'];
  selectedAlgorithms: string[] = [];
  mode = 'Visualize';
  speed = 100;

  constructor(private configService: ConfigService) {
    effect(() => {
      this.selectedAlgorithms = this.configService.algorithms();
    })
  }

  toggle(alg: string) {
    const id = this.selectedAlgorithms.indexOf(alg);
    if (id != -1) {
      this.configService.removeAlgorithm(id);
    }
    else {
      this.selectedAlgorithms.push(alg);
      this.configService.addAlgorithm(alg);
    }
  }

  setArray(arrayString: string) {
    this.configService.setArray(arrayString.split(',').map(Number));
    console.log(this.configService.array())
  }

  toggleMode() {
    this.configService.toggleMode();
    this.mode = this.configService.mode();
  }

  setSpeed(value: string) {
    this.speed = Number(value);
    this.configService.setSpeed(this.speed);
  }
}
