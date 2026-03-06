import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ConfigService } from '../../services/config-service';

@Component({
  selector: 'app-config-bar',
  imports: [CommonModule],
  templateUrl: './config-bar.html',
  styleUrl: './config-bar.css',
})
export class ConfigBar {
  algorithms = ['Selection', 'Insertion', 'Bubble', 'Merge', 'Heap', 'Quick'];
  selectedAlgorithms: string[] = []

  constructor(private configService: ConfigService) {}

  toggle(alg: string) {
    const id = this.selectedAlgorithms.indexOf(alg);
    if (id != -1) {
      this.selectedAlgorithms.splice(id, 1);  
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
}
