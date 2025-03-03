import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { PlayerData } from '../../../../service/game.service';
import { FunButtonComponent } from '../fun-button/fun-button.component';
import { GuessingPlayerComponent } from '../image-question/guessing-player/guessing-player.component';

@Component({
  selector: 'app-sound-question',
  standalone: true,
  imports: [CommonModule, FunButtonComponent, GuessingPlayerComponent],
  template: `<div class="container">
    <ng-container *ngIf="readonly">
      <div #titleParent class="title pulse">
        <div class="hidden" [ngClass]="{ fadeIn: true }">{{ label }}</div>
      </div>
      <div class="sound" *ngIf="soundUrl">
        <audio #audioControl controls [src]="soundUrl"></audio>
      </div>
      <div class="guessing-player" *ngIf="guessingPlayer">
        <app-guessing-player
          (isCorrect)="hasGuessedCorrect.emit($event)"
          [player]="guessingPlayer"
        ></app-guessing-player>
      </div>
    </ng-container>
    <ng-container *ngIf="!readonly">
      <app-fun-button
        [canClick]="guessingPlayer === undefined"
        (pressed)="guesse()"
      ></app-fun-button>
    </ng-container>
  </div>`,
  styleUrl: './sound-question.component.scss',
})
export class SoundQuestionComponent {
  @Input() public guessingPlayer: PlayerData | undefined;
  @Input() public readonly: boolean | undefined;
  @Input() public label: string | undefined;
  @Input() public soundUrl: string | undefined;

  @Output() public guess: EventEmitter<void> = new EventEmitter();
  @Output() public hasGuessedCorrect: EventEmitter<boolean> =
    new EventEmitter();

  @ViewChild('audioControl') audioControl: any;

  constructor(private cdRef: ChangeDetectorRef) {}

  ngOnChanges(): void {
    if (this.guessingPlayer && this.audioControl) {
      this.audioControl.nativeElement?.pause();
    }
  }

  public guesse() {
    console.log('emitted 2');
    this.guess.emit();
  }
}
