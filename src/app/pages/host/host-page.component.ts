import {AfterContentChecked, Component, OnDestroy, OnInit} from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import {GameService, GameState, PlayerData} from '../../service/game.service';
import { CommonModule } from '@angular/common';
import { PlayerCardComponent } from '../queue-page/components/player-card.component';
import { Router, RouterModule } from '@angular/router';
import { RoutePaths } from '../../app.routes';
import {Subject, takeUntil} from "rxjs";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-host-page',
  standalone: true,
  imports: [PlayerCardComponent, CommonModule, RouterModule, FormsModule],
  template: `<div class="page-container">
    <input type="text" [(ngModel)]="code">
    <button (click)="createRoom()">go</button>
</div>`,
  styleUrl: './host-page.component.scss'
})
export class HostPageComponent implements OnDestroy{
  private destroy$ = new Subject<void>();
  public code = '';
  constructor(private websocketService: WebsocketService, private gameService: GameService, private router: Router) {
    this.websocketService.connect().pipe(takeUntil(this.destroy$)).subscribe((x) => {})
    this.websocketService.onMessage().pipe(takeUntil(this.destroy$)).subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'createRoom' && message.code !== undefined) {
        this.gameService.enableHost();
        this.gameService.setRoomCode(message.code);
        this.router.navigateByUrl(RoutePaths.overview);
      }
    })
  }
  public createRoom() {
    this.websocketService.createRoom(this.code);
    console.log('connected as host')
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}