import {AfterContentChecked, Component, OnDestroy, OnInit} from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import {GameService, GameState, PlayerData} from '../../service/game.service';
import { CommonModule } from '@angular/common';
import { PlayerCardComponent } from '../queue-page/components/player-card.component';
import { Router, RouterModule } from '@angular/router';
import { RoutePaths } from '../../app.routes';
import {Subject, takeUntil} from "rxjs";

@Component({
  selector: 'app-overview-page',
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
  styleUrl: './overview-page.component.scss'
})
export class OverviewPageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  public players: PlayerData[] = [];
  public gameState: GameState | undefined;
  public isHost: boolean = false;
  public waitingForNextQuestion: boolean = false;
  constructor(private websocketService: WebsocketService, private gameService: GameService, private router: Router) {
  }

  public start() {
    this.gameService.enableHost();
    this.websocketService.startGame()
  }
  public nextQuestion() {
    this.websocketService.startGame()
  }

  ngOnInit(): void {
    this.isHost = this.gameService.isHost;
    this.websocketService.getPlayers();
    this.websocketService.getGameState();


    this.websocketService.onMessage().pipe(takeUntil(this.destroy$)).subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'playerList') {
        this.players = message.players.filter((x: PlayerData) => x.connected).sort((a: PlayerData, b: PlayerData) => b.score - a.score);
        this.updateCards();
      }
      if (message.type === 'gameState') {
        this.gameState = message.status;
        if (message.status === GameState.waiting_for_answers) {
          this.router.navigateByUrl(RoutePaths.question)
        }
        if (message.status === GameState.waiting_for_question) {
          this.waitingForNextQuestion = true;
        }
      }
    })
  }

  public updateCards(): void {
    setTimeout(() => {
      if (document.getElementsByClassName('cards')[0]) {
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
    }, 200)
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  protected readonly GameState = GameState;
}