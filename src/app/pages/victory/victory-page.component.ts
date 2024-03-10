import {AfterContentChecked, Component, Input, OnDestroy, OnInit} from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import {GameService, GameState, PlayerData} from '../../service/game.service';
import { CommonModule } from '@angular/common';
import { PlayerCardComponent } from '../queue-page/components/player-card.component';
import { Router, RouterModule } from '@angular/router';
import { RoutePaths } from '../../app.routes';
import {Subject, takeUntil, takeWhile} from "rxjs";
import {FormsModule} from "@angular/forms";
import JSConfetti from 'js-confetti'
@Component({
  selector: 'app-victory-page',
  standalone: true,
  imports: [PlayerCardComponent, CommonModule, RouterModule, FormsModule],
  template: `<div class="page-container">
    <div class="pulse">
      <app-player-card *ngFor="let player of winners" [player]="player" [showPointsAdjustment]="false"></app-player-card>
    </div>
</div>`,
  styleUrl: './victory-page.component.scss'
})
export class VictoryPage implements OnDestroy {
  private destroy$ = new Subject<void>();
  public jsConfetti;
  private applauseSound: HTMLAudioElement | undefined;

  public winners: PlayerData[] = []

  constructor(private websocketService: WebsocketService, private gameService: GameService, private router: Router) {
    this.jsConfetti = new JSConfetti()
    this.showConfetti();
    this.applauseSound = new Audio();
    this.applauseSound.src = '/assets/sounds/applause.mp3';
    this.applauseSound.loop = false;
    this.applauseSound.load();
    this.applauseSound.play();

    this.websocketService.getPlayers()
    this.websocketService.onMessage().pipe(takeUntil(this.destroy$)).subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'playerList') {
        const players = message.players;
        const highScore = -1;
        for (const player of players) {
          if (player.score > highScore) {
            this.winners = [player];
          } else if (player.score === highScore) {
            this.winners.push(player)
          }
        }
      }
    });
    }
  public showConfetti(): void {
    setTimeout(() => {
      this.jsConfetti.addConfetti({
        emojis: ['🏆', '🥳', '🎉', '👍', '🤓'],
      })
      this.showConfetti();
    }, 1000)
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}