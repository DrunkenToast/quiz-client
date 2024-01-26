import { Injectable } from '@angular/core';
import { NEVER, Observable } from 'rxjs';
import { WebsocketService } from './websocket.service';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  public players: PlayerData[] = [];

  constructor(websocketService: WebsocketService){
    websocketService.onMessage().subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'playerList') {
        console.log('ok')
      }
    })
  }

}

export interface PlayerData {
  score: number;
  lastPulse: number;
  connected: boolean;
  name: string;
}