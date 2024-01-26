import { Component, Input } from '@angular/core';
import { PlayerData } from '../../../service/game.service';

@Component({
  selector: 'app-player-card',
  standalone: true,
  imports: [],
  template: `<div class="container">
    {{player?.name}}
  </div>`,
  styleUrl: './player-card.component.scss'
})
export class PlayerCardComponent {
  @Input()
  public player: PlayerData | undefined;
}
