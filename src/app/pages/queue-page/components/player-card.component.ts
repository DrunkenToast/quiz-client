import { Component, Input } from '@angular/core';
import { PlayerData } from '../../../service/game.service';

@Component({
  selector: 'app-player-card',
  standalone: true,
  imports: [],
  template: `
    <div class="container">
      {{player?.name}} {{ player && player.score && player.score > 0 ? ' - ' + player.score : ''}}
    </div>`,
  styleUrl: './player-card.component.scss'
})
export class PlayerCardComponent {
  @Input()
  public player: PlayerData | undefined;
}
