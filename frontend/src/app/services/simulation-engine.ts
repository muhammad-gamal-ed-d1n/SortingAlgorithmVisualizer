import { effect, Injectable, signal } from '@angular/core';
import { ConfigService } from './config-service';
import SockJS from 'sockjs-client';
import { Client, IMessage } from '@stomp/stompjs';
import { Step } from '../model/step';
import { ComparisonRequest } from '../model/comparison-request';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Data } from '../model/data';

@Injectable({
  providedIn: 'root',
})
export class SimulationEngine {
  array = signal<number[]>([]);
  algorithms: string[];
  stompClient!: Client;
  currentStep = signal<Step | null>(null);
  requests: ComparisonRequest[] = [];

  constructor(private configService: ConfigService, private http: HttpClient) {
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
    const payload = {
      array: this.array(),
      algorithms: this.algorithms,
      speed: this.configService.speed()
    };

    this.stompClient.publish({
      destination: "/app/start",
      body: JSON.stringify(payload)
    });
  }

  makeRequest(): Observable<Data[]> {
    return this.http.post<Data[]>('http://localhost:8080/compare', this.requests);
  }
}
