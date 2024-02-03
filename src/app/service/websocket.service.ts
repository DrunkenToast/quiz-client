import { Injectable } from '@angular/core';
import { Observable, Subject, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WebsocketService {
  public socket: WebSocket | undefined;
  public name: string | undefined;
  public connectionSubject: Subject<void> = new Subject<void>();
  constructor() {  }

  connect(): Observable<void>  {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
      this.socket = new WebSocket('ws://localhost:9231');
      this.pulse();
      this.socket.addEventListener('close', () => {
        this.socket?.close();
      });
      this.socket.addEventListener('open', () => {
        this.connectionSubject.next(); // Trigger emission of value when connection is established
      });
    }
    return this.connectionSubject.asObservable(); // Return observable to track connection
  }
  setName = (name: string) => {
    this.name = name;
  }
  getPlayers() {
    const payload = JSON.stringify({
      type: 'playerList',
    });

    this.send(payload);
  }
  getGameState() {
    const payload = JSON.stringify({
      type: 'gameState',
    });

    this.send(payload);
  }
  getCurrentQuestion() {
    const payload = JSON.stringify({
      type: 'currentQuestion',
    });

    this.send(payload);
  }
  register(name: string, profilePictureId: string) {
    const registrationMessage = JSON.stringify({
      type: 'register',
      name: name,
      profilePictureId: profilePictureId
    });

    this.send(registrationMessage);
  }
  startGame() {
    const payload = JSON.stringify({
      type: 'startGame',
    });

    this.send(payload);
  }
  answerQuestion(answer: any) {
    const payload = JSON.stringify({
      type: 'answerQuestion',
      name: this.name,
      answer: JSON.stringify(answer)
    });

    this.send(payload);
  }
  guesse() {
    const payload = JSON.stringify({
      type: 'guesse',
      name: this.name,
    });

    this.send(payload);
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
