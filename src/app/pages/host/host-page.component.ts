import { Component } from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import { GameService, PlayerData } from '../../service/game.service';
import { CommonModule } from '@angular/common';
import { PlayerCardComponent } from '../queue-page/components/player-card.component';
import { Router, RouterModule } from '@angular/router';
import { routePaths } from '../../app.routes';

@Component({
  selector: 'app-host-page',
  standalone: true,
  imports: [PlayerCardComponent, CommonModule, RouterModule],
  template: `<div class="page-container">
  <div class="title pulse"> CURRENT TEAMS</div>
  <div class="cards">
    <app-player-card *ngFor="let player of players" [player]="player"></app-player-card>
  </div>
  <div class="spacer"></div> 
  <button class="start" (click)="start()" *ngIf="!started">START</button>
  <div class="spacer"></div> 
</div>`,
  styleUrl: './host-page.component.scss'
})
export class HostPageComponent {
  public players: PlayerData[] = [];
  public started: boolean = false;
  constructor(private websocketService: WebsocketService, private gameService: GameService, private router: Router) {
    this.websocketService.connect().subscribe(connected => {
      this.websocketService.getPlayers();
      this.websocketService.getGameState();
    })

    this.websocketService.onMessage().subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'playerList') {
        this.players = message.players.filter((x: PlayerData) => x.connected);
      }
    })

    this.gameService.getStartedObservable().subscribe(x => {
      this.started = x;
      if (this.started) {
        this.gameService.enableHost();
        this.router.navigateByUrl(routePaths.question)
      }
    });
  }

  public start() {
    this.websocketService.startGame()
  }

}
