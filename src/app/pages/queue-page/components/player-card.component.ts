import {Component, EventEmitter, Input, Output} from '@angular/core';
import { PlayerData } from '../../../service/game.service';
import { CommonModule } from '@angular/common';
import { PlayerimageComponent } from './player-image.component';

@Component({
  selector: 'app-player-card',
  standalone: true,
  imports: [CommonModule, PlayerimageComponent],
  template: `
    <div class="container" *ngIf="player">
     <app-player-image [player]="player" (click)="decreasePoint.emit(player.name)"></app-player-image>
      <div class="player-info">
        <div class="name" (click)="increasePoint.emit(player.name)">{{player.name}}</div>
        <div class="score" *ngIf="showPoints">{{player.score}} Points</div>
      </div>
      <div class="score-adjustment scale" *ngIf="showPointsAdjustment && player.lastScoreAdjustment && player.lastScoreAdjustment !== 0">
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
  @Input()
  public showPointsAdjustment: boolean = true;
  @Output()
  public increasePoint: EventEmitter<string> = new EventEmitter();
  @Output()
  public decreasePoint:  EventEmitter<string> = new EventEmitter();
}
