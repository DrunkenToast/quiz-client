import { Component, Input } from '@angular/core';
import { PlayerData } from '../../../service/game.service';
import { CommonModule } from '@angular/common';
import { PlayerimageComponent } from './player-image.component';

@Component({
  selector: 'app-player-card',
  standalone: true,
  imports: [CommonModule, PlayerimageComponent],
  template: `
    <div class="container" *ngIf="player">
     <app-player-image [player]="player"></app-player-image>
      <div class="player-info">
        <div class="name">{{player.name}}</div>
        <div class="score" *ngIf="showPoints">{{player.score}} Points</div>
      </div>
      <div class="score-adjustment scale" *ngIf="player.lastScoreAdjustment && player.lastScoreAdjustment !== 0">
        {{player.lastScoreAdjustment > 0 ? '+' : ''}}{{player.lastScoreAdjustment}}
      </div>

    </div>`,
  styleUrl: './player-card.component.scss'
})
export class PlayerCardComponent {
  @Input()
  public player: PlayerData | undefined;
  @Input()
  public showPoints: boolean = true;
}
