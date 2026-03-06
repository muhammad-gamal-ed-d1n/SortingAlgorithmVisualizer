import { Component, signal } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { ConfigBar } from "./layout/config-bar/config-bar";
import { MainLayout } from "./layout/main-layout/main-layout";

@Component({
  selector: 'app-root',
  imports: [MainLayout],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {



  // arr: number[] = [5, 2, 3, 6, 1, 4]
  // stompClient!: Client

  // connect() {
  //   const socket = new SockJS('http://localhost:8080/ws');

  //   this.stompClient = new Client({
  //     webSocketFactory: () => socket,

  //     onWebSocketError: (err) => {
  //       console.log("WebSocketError: ", err);
  //     },

  //     onStompError: (frame) => {
  //       console.log("Stomp Error: ", frame.headers['message']);
  //       console.log("Error Body: ", frame.body);
  //     },

  //     onConnect: () => {

  //       this.stompClient.subscribe('/topic/insertion',
  //         (payload: IMessage) => {
  //           console.log(payload)
  //           if (payload.body == "Insertion Started") {

  //           }
  //           else {
  //             this.arr = JSON.parse(payload.body) as (number[]);
  //           }
  //         }
  //       )
  //     }
  //   })

  //   this.stompClient.activate();
  // }

  // ngOnInit() {
  //   this.connect()
  // }

  // start() {
  //   this.stompClient.publish({
  //     destination: "/app/startInsertion",
  //     body: JSON.stringify(this.arr)
  //   })
  // }
}
