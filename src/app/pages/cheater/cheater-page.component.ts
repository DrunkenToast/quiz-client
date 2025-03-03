import {
  AfterContentChecked,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import { GameService, GameState, PlayerData } from '../../service/game.service';
import { CommonModule } from '@angular/common';
import { PlayerCardComponent } from '../queue-page/components/player-card.component';
import { Router, RouterModule } from '@angular/router';
import { RoutePaths } from '../../app.routes';
import { Subject, takeUntil } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-host-page',
  standalone: true,
  imports: [PlayerCardComponent, CommonModule, RouterModule, FormsModule],
  template: `<div class="page-container">
    <p>Cheater pov:</p>
    <div [innerHTML]="currentAnswer"></div>
  </div>`,
  styleUrl: './cheater-page.component.scss',
})
export class CheaterPage implements OnDestroy {
  private destroy$ = new Subject<void>();
  public currentAnswer: string | undefined;
  constructor(
    private websocketService: WebsocketService,
    private gameService: GameService,
    private router: Router,
  ) {
    this.websocketService
      .connect()
      .pipe(takeUntil(this.destroy$))
      .subscribe((x) => {
        this.websocketService.registerCheater();
      });
    this.websocketService
      .onMessage()
      .pipe(takeUntil(this.destroy$))
      .subscribe((payload) => {
        const message = JSON.parse(payload.data);
        if (message.type === 'currentAnswer' && message.answer !== undefined) {
          this.currentAnswer = message.answer;
        }
      });
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
