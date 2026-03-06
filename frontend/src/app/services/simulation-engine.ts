import { effect, Injectable, signal } from '@angular/core';
import { ConfigService } from './config-service';
import SockJS from 'sockjs-client';
import { Client, IMessage } from '@stomp/stompjs';
import { connect } from 'rxjs';
import { webSocket } from 'rxjs/webSocket';
import { Step } from '../model/step';

@Injectable({
  providedIn: 'root',
})
export class SimulationEngine {
  array = signal<number[]>([]);
  algorithms: string[];
  stompClient!: Client;
  currentStep = signal<Step | null>(null);

  constructor(private configService: ConfigService) {
    this.algorithms = configService.algorithms();
    this.connect();
    effect(() => {
      this.array.set(this.configService.array());
    })
  }

  connect() {
    const socket = new SockJS('http://localhost:8080/ws');

    this.stompClient = new Client({
      webSocketFactory: () => socket,

      onWebSocketError: (err) => {
        console.log("WebSocketError: ", err);
      },

      onStompError: (frame) => {
        console.log("StompErrorHeader: ", frame.headers['message']);
        console.log("StompErrorBody: ", frame.body);
      },

      onConnect: () => {
        this.stompClient.subscribe("/topic/step", 
          (payload: IMessage) => {
            const step = JSON.parse(payload.body) as (Step);
            this.currentStep.set({
              algorithm: step.algorithm,
              to: step.to,
              from: step.from,
              value: step.value,
              type: step.type
            })
          }
        )
      }
    })
    this.stompClient.activate();
  }

  startSimulation() {
    this.stompClient.publish({
      destination: "/app/startInsertion",
      body: JSON.stringify(this.array())
    })
  }
}
