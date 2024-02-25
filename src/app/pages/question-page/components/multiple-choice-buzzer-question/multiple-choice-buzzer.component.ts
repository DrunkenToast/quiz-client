import {AfterContentChecked, Component, EventEmitter, Input, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import {FunButtonComponent} from "../fun-button/fun-button.component";
import {PlayerData} from "../../../../service/game.service";
import {GuessingPlayerComponent} from "../image-question/guessing-player/guessing-player.component";

@Component({
  selector: 'app-multiple-choice-buzzer',
  standalone: true,
  imports: [CommonModule, CommonModule, FunButtonComponent, GuessingPlayerComponent],
  template: `<div class="container" >
    <div #titleParent *ngIf="readonly" class="title pulse"><div class="hidden"  [ngClass]="{'fadeIn': true}">{{question}}</div></div>
    <div class="guessing-player" *ngIf="guessingPlayer && readonly">
      <app-guessing-player (isCorrect)="hasGuessedCorrect.emit($event)"  [player]="guessingPlayer"></app-guessing-player>
    </div>
    <div class="answers" *ngIf="!readonly">
      <app-fun-button [canClick]="guessingPlayer === undefined" (pressed)="guesse()"></app-fun-button>
    </div>
  </div>`,
  styleUrl: './multiple-choice-buzzer.component.scss'
})
export class MultipleChoiceBuzzerComponent {
  @Input()
  public question: string | undefined;
  @Input()
  public guessingPlayer: PlayerData | undefined;
  @Input()
  public readonly: boolean = false;
  @Output()
  public guess: EventEmitter<void> = new EventEmitter()
  @Output()
  public hasGuessedCorrect: EventEmitter<boolean> = new EventEmitter()

  constructor(){
  }
  public guesse() {
    this.guess.emit()
  }
}