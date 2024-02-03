import {AfterContentChecked, Component, OnInit} from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import {GameService, GameState, PlayerData} from '../../service/game.service';
import { CommonModule } from '@angular/common';
import { PlayerCardComponent } from '../queue-page/components/player-card.component';
import { Router, RouterModule } from '@angular/router';
import { routePaths } from '../../app.routes';

@Component({
  selector: 'app-host-page',
  standalone: true,
  imports: [PlayerCardComponent, CommonModule, RouterModule],
  template: `<div class="page-container">
  <div class="title pulse" *ngIf="gameState === GameState.waiting_to_start || isHost">CURRENT TEAMS</div>
  <div class="title pulse" *ngIf="gameState !== GameState.waiting_to_start && !isHost">CURRENT SCORES</div>
  <div class="cards">
    <div *ngFor="let player of players"><app-player-card [player]="player"></app-player-card></div>
  </div>
  <div class="spacer"></div> 
  <button class="start" (click)="start()" *ngIf="gameState === GameState.waiting_to_start">START</button>
  <button class="start" (click)="nextQuestion()" *ngIf="gameState !== GameState.waiting_to_start && isHost && waitingForNextQuestion && gameState !== GameState.finished ">NEXT QUESTION</button>
  <div class="spacer"></div> 
</div>`,
  styleUrl: './host-page.component.scss'
})
export class HostPageComponent implements OnInit, AfterContentChecked {
  public players: PlayerData[] = [];
  public gameState: GameState | undefined;
  public isHost: boolean = false;
  public waitingForNextQuestion: boolean = false;
  constructor(private websocketService: WebsocketService, private gameService: GameService, private router: Router) {}

  public start() {
    this.gameService.enableHost();
    this.websocketService.startGame()
  }
  public nextQuestion() {
    this.websocketService.startGame()
  }

  ngOnInit(): void {
    this.isHost = this.gameService.isHost;
    if (this.websocketService.socket && this.websocketService.socket.readyState === WebSocket.OPEN) {
      this.websocketService.getPlayers();
      this.websocketService.getGameState();
    } else {
      this.gameService.enableHost();
      this.websocketService.connect().subscribe(connected => {
        this.websocketService.getPlayers();
        this.websocketService.getGameState();
      })
    }

    this.websocketService.onMessage().subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'playerList') {
        this.players = message.players.filter((x: PlayerData) => x.connected).sort((a: PlayerData, b: PlayerData) => b.score - a.score);
      }
    })

    this.gameService.getGameStateChanged().subscribe((state) => {
      this.gameState = state;
    })
    this.gameService.getIsWaitingForAnswers().subscribe(x => {
      this.router.navigateByUrl(routePaths.question)
    });
    this.gameService.getIsWaitingForNextQuestion().subscribe(x => {
      this.waitingForNextQuestion = x;
    });
  }

  ngAfterContentChecked(): void {
    const cards = document.getElementsByClassName('cards')[0].children;
    Array.from(cards).forEach(function(card, index) {
      setTimeout(function() {
        if (index % 2 === 0) {
          (card as HTMLElement).classList.add('fly-in-left')
        } else {
          (card as HTMLElement).classList.add('fly-in-right')
        }
      }, index * 100); // Delay each card by 0.25s (250ms)
    });
    }

  protected readonly GameState = GameState;
}