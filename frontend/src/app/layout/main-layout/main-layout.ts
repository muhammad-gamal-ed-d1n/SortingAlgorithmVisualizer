import { Component } from '@angular/core';
import { ConfigBar } from "../config-bar/config-bar";
import { Visualizer } from "../visualizer/visualizer";

@Component({
  selector: 'app-main-layout',
  imports: [ConfigBar, Visualizer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {

}
