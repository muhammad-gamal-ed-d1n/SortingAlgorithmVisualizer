import { Component, effect } from '@angular/core';
import { ConfigBar } from "../config-bar/config-bar";
import { Visualizer } from "../visualizer/visualizer";
import { ConfigService } from '../../services/config-service';
import { ComparisonMenu } from "../comparison-menu/comparison-menu";

@Component({
  selector: 'app-main-layout',
  imports: [ConfigBar, Visualizer, ComparisonMenu],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  mode = 'Visualize';

  constructor(private configService: ConfigService) {
    effect(() => {
      this.mode = this.configService.mode();  
    })
  }
}
