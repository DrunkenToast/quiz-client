import { Component, Input } from '@angular/core';
import { PlayerData } from '../../../service/game.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player-image',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="image-container" *ngIf="player">
      <div class="image-container" [ngStyle]="{'border-color': borderColor}"><img class="image" [src]="'/assets/chickens/' + player.profilePictureId + '.jpg'" alt=""></div>
    </div>`,
  styleUrl: './player-image.component.scss'
})
export class PlayerimageComponent {
  @Input()
  public player: PlayerData | undefined;
  @Input()
  public borderColor: string = 'black'
}
