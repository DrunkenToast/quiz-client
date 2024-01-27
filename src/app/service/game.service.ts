import { Injectable } from '@angular/core';
import { WebsocketService } from './websocket.service';
import { Observable, Subject, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  public players: PlayerData[] = [];
  private startedSubject: Subject<boolean> = new Subject<boolean>();
  public isHost: boolean = false;

  constructor(websocketService: WebsocketService){
    websocketService.connectionSubject.subscribe(connected => {
      websocketService.onMessage().subscribe(payload => {
        const message = JSON.parse(payload.data);
        if (message.type === 'playerList') {
          this.players = message.playerList;
        }
        if (message.type === 'gameState') {
          this.startedSubject.next(message.status === 'started');
        }
      })
    })
  }
  getStartedObservable(): Observable<boolean> {
    return this.startedSubject.asObservable();
  }
  enableHost(): void {
    this.isHost = true;
  }
}

export interface PlayerData {
  score: number;
  lastPulse: number;
  connected: boolean;
  name: string;
}