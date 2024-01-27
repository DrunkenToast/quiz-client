import { Injectable } from '@angular/core';
import { NEVER, Observable, Subject, take } from 'rxjs';
import { GameService } from './game.service';

@Injectable({
  providedIn: 'root',
})
export class WebsocketService {
  private socket: WebSocket | undefined;
  public name: string | undefined;
  private connectionSubject: Subject<void> = new Subject<void>();

  constructor() {}

  connect(): Observable<void>  {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
      this.connectionSubject.next(); // Trigger emission of value when connection is established

      this.socket = new WebSocket('ws://localhost:5200');
      this.pulse();
      this.socket.addEventListener('close', () => {
      this.socket?.close();
  });
    }
    return this.connectionSubject.asObservable().pipe(take(1)); // Return observable to track connection
  }
  setName = (name: string) => {
    console.log(name)
    this.name = name;
  }

  pulse(): void {
    setTimeout(() => {
      if (!this.name) {
        this.pulse();
        return;
      }
      const hearthBeatMessage = JSON.stringify({
        type: 'hearthbeat',
        name: this.name

      });  
      this.send(hearthBeatMessage);
      this.pulse();
    }, 3000)
  }

  send(message: string): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(message);
    } else {
      console.warn('WebSocket is not open. Unable to send message.');
    }
  }

  onMessage(): Observable<MessageEvent> {
    return new Observable((observer) => {
      this.socket?.addEventListener('message', (event) => {
        observer.next(event);
      });
    });
  }

}
