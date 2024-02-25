import {AfterContentChecked, Component, OnDestroy, OnInit} from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import {GameService, GameState, PlayerData} from '../../service/game.service';
import { CommonModule } from '@angular/common';
import { PlayerCardComponent } from '../queue-page/components/player-card.component';
import { Router, RouterModule } from '@angular/router';
import { RoutePaths } from '../../app.routes';
import {Subject, takeUntil} from "rxjs";

@Component({
  selector: 'app-host-page',
  standalone: true,
  imports: [PlayerCardComponent, CommonModule, RouterModule],
  template: `<div class="page-container">
</div>`,
  styleUrl: './host-page.component.scss'
})
export class HostPageComponent implements OnDestroy{
  private destroy$ = new Subject<void>();

  constructor(private websocketService: WebsocketService, private gameService: GameService, private router: Router) {
    console.log('connecting as host...')
    this.websocketService.connect().pipe(takeUntil(this.destroy$)).subscribe(connected => {

      console.log('connected as host')
      this.gameService.enableHost();
      this.router.navigateByUrl(RoutePaths.overview);
    })
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}