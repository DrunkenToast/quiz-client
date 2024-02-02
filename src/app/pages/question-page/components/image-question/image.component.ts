import {AfterContentChecked, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ng2FittextModule } from 'ng2-fittext';
import * as L from 'leaflet';
import {ImageSquaresComponent} from "./squared-image/squared-image.component";

@Component({
  selector: 'app-image-question',
  standalone: true,
  imports: [CommonModule, Ng2FittextModule, ImageSquaresComponent],
  template: `<div class="container" >
    <div #titleParent class="title pulse"><div class="hidden"  [ngClass]="{'fadeIn': showQuestion}" [fittext]="true" [container]="titleParent" [modelToWatch]="showQuestion">GUESS</div></div>
      <div class="image" *ngIf="readonly || true">
        <app-image-squares imageUrl="https://www.alleycat.org/wp-content/uploads/2019/03/FELV-cat.jpg" [numberOfSquares]="20"></app-image-squares>
      </div>
  </div>`,
  styleUrl: './image.component.scss'
})
export class ImageComponent implements AfterContentChecked {
  public showQuestion: boolean = false;
  @Input()
  public readonly: boolean = false;

  constructor(){
  }


  ngAfterContentChecked(): void {
        setTimeout(() => {
          this.showQuestion = true
        },500)
  }
}