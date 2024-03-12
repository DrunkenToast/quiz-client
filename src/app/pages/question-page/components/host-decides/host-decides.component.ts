import {AfterContentChecked, Component, EventEmitter, Input, OnChanges, OnInit, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FunButtonComponent } from '../fun-button/fun-button.component';
import {PlayerData} from "../../../../service/game.service";
import {PlayerCardComponent} from "../../../queue-page/components/player-card.component";
import {ImageBlurComponent} from "../image-question/blur-image/blur-image.component";

@Component({
  selector: 'app-host-decides-question',
  standalone: true,
  imports: [CommonModule, FunButtonComponent, PlayerCardComponent, ImageBlurComponent],
  template: `<div class="container" >
    <ng-container *ngIf="readonly">
      <div (click)="next.emit()">
        <div class="title pulse" *ngIf="!imageUrl"><div class="hidden" [ngClass]="{'fadeIn': true}">{{label}}</div></div>
        <div class="image" *ngIf="imageUrl">
          <app-image-blur [imageUrl]="imageUrl" [blurAmount]="distortionIntensity ?? 10"></app-image-blur>
        </div>
      </div>
    </ng-container>
    <div *ngIf="!readonly" (click)="getCat()">
      <p>        nothing to do here.. click if you're border</p>
      <img *ngIf="randomCatImageUrl" [src]="randomCatImageUrl">
    </div>
  </div>`,
  styleUrl: './host-decides.component.scss'
})
export class HostDecidesComponent {
  @Input()
  public readonly: boolean = false;
  @Input()
  public label: string | undefined;
  @Input()
  public imageUrl: string | undefined;
  @Input()
  public distortionIntensity: number | undefined = 0;

  @Output()
  public next: EventEmitter<void> = new EventEmitter()

  public async getCat(): Promise<void> {
    const res = await fetch('https://api.thecatapi.com/v1/images/search')
    this.randomCatImageUrl =  (await res.json())[0].url;
    console.log((await res.json()))
  }
  public randomCatImageUrl: string | undefined
  constructor() {
  }
}