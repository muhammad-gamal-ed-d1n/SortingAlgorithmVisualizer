import { Component } from '@angular/core';

@Component({
  selector: 'app-visualizer',
  imports: [],
  templateUrl: './visualizer.html',
  styleUrl: './visualizer.css',
})
export class Visualizer {
  arr = [1, 2, 3 ,4, 5];
  algorithms: string[] = ['Insertion'];
}
