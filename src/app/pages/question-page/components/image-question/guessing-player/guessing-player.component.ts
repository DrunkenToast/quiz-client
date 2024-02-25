import {AfterContentChecked, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import {PlayerCardComponent} from "../../../../queue-page/components/player-card.component";
import {PlayerData} from "../../../../../service/game.service";

@Component({
  selector: 'app-guessing-player',
  standalone: true,
  imports: [CommonModule, PlayerCardComponent,],
  template: `<div class="container" >
    <div class="guessing-player" *ngIf="player">
      <div class="plus" (click)="isCorrect.emit(true)">:)</div>
      <app-player-card [player]="player"></app-player-card>
      <div class="minus" (click)="isCorrect.emit(false)">:(</div>
    </div>
  </div>`,
  styleUrl: './guessing-player.component.scss'
})
export class GuessingPlayerComponent {
  @Input()
  public player: PlayerData | undefined;

  @Output()
  public isCorrect: EventEmitter<boolean> = new EventEmitter()
  constructor(){
  }

}