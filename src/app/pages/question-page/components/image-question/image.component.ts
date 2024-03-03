import {AfterContentChecked, Component, EventEmitter, Input, OnChanges, OnInit, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ImageBlurComponent} from "./blur-image/blur-image.component";
import { FunButtonComponent } from '../fun-button/fun-button.component';
import {PlayerData} from "../../../../service/game.service";
import {PlayerCardComponent} from "../../../queue-page/components/player-card.component";
import {GuessingPlayerComponent} from "./guessing-player/guessing-player.component";
import {ImageSquaresComponent} from "./squared-image/squared-image.component";

@Component({
  selector: 'app-image-question',
  standalone: true,
  imports: [CommonModule, ImageBlurComponent,ImageSquaresComponent, FunButtonComponent, PlayerCardComponent, GuessingPlayerComponent],
  template: `<div class="container" >
    <ng-container *ngIf="readonly">
    <div #titleParent class="title pulse"><div class="hidden"  [ngClass]="{'fadeIn': true}">{{label}}</div></div>
      <div class="image" *ngIf="distortion === ImageDistortionType.blocks">
        <app-image-squares [imageUrl]="imageUrl" [stopAnimation]="guessingPlayer !== undefined" [numberOfSquares]="20"></app-image-squares>
      </div>
      <div class="image" *ngIf="distortion === ImageDistortionType.none">
        <img [src]="imageUrl">
      </div>
      <div class="image" *ngIf="distortion === ImageDistortionType.blur">
        <app-image-blur [imageUrl]="imageUrl"></app-image-blur>
      </div>
      <div class="guessing-player" *ngIf="guessingPlayer">
        <app-guessing-player (isCorrect)="hasGuessedCorrect.emit($event)"  [player]="guessingPlayer"></app-guessing-player>
      </div>
    </ng-container>
    <ng-container *ngIf="!readonly">
      <app-fun-button [canClick]="guessingPlayer === undefined" (pressed)="guesse()"></app-fun-button>
    </ng-container>
  </div>`,
  styleUrl: './image.component.scss'
})
export class ImageComponent {
  public ImageDistortionType = ImageDistortionType;
  @Input()
  public readonly: boolean = false;
  @Input()
  public guessingPlayer: PlayerData | undefined;
  @Input()
  public label: string | undefined;
  @Input()
  public imageUrl: string | undefined;
  @Input()
  public distortion: ImageDistortionType = ImageDistortionType.none;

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
export enum ImageDistortionType {
  'blocks',
  'blur',
  'none'
}