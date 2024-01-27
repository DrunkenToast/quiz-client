import { Component } from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import { PlayerCardComponent } from './components/player-card.component';
import {GameService, GameState, PlayerData} from '../../service/game.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { routePaths } from '../../app.routes';

@Component({
  selector: 'app-queue-page',
  standalone: true,
  imports: [PlayerCardComponent, CommonModule, RouterModule],
  template: `<div class="page-container">
  <div class="title pulse"> WAITING FOR HOST TO START</div>
  <div class="cards">
    <app-player-card *ngFor="let player of players" [player]="player"></app-player-card>
  </div>
  <div class="spacer"></div> 
</div>`,
  styleUrl: './queue-page.component.scss'
})
export class QueuePageComponent {
  public players: PlayerData[] = []
  constructor(private websocketService: WebsocketService, public router: Router, public gameService: GameService) {
    this.websocketService.getGameState();
    this.websocketService.onMessage().subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'playerList') {
        this.players = message.players.filter((x: PlayerData) => x.connected);
      }
      if (message.type === 'gameState') {
        if (message.status === GameState.waiting_for_answers) {
          this.router.navigateByUrl(routePaths.question)
        }
      }
    })
  }
}
