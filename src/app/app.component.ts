import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { WebsocketService } from './service/websocket.service';
import { RoutePaths } from './app.routes';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `<div class="router-container">
    <router-outlet *ngIf="initialized"></router-outlet>
  </div>`,
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  public initialized = false;
  constructor(
    public websocketService: WebsocketService,
    public router: Router,
  ) {
    setTimeout(() => {
      window.scrollTo(1, 1); // values are x,y-offset
    }, 0);
  }
  async ngOnInit(): Promise<void> {
    console.log('init');
    const doc = document.documentElement;
    if (window.location.pathname === '/host') {
      this.initialized = true;
      return;
    }
    const storedName = localStorage.getItem('user_name');
    const storedRoomCode = localStorage.getItem('room_code');
    if (!storedName || !storedRoomCode) {
      localStorage.removeItem('user_name');
      localStorage.removeItem('room_code');
      this.initialized = true;
      this.router.navigateByUrl(RoutePaths.joinRoom);
    } else {
      const confirmMessage = `A previous name "${storedName}" is found. Do you want to continue with this name?`;
      if (confirm(confirmMessage)) {
        // Continue with the stored name
        this.websocketService.setName(storedName); // Set the name in the WebSocket service
        this.websocketService
          .connect()
          .pipe(takeUntil(this.destroy$))
          .subscribe(() => {
            console.log('WebSocket connection re-established.');
            this.websocketService.joinRoom(storedRoomCode);
            this.websocketService
              .onMessage()
              .pipe(takeUntil(this.destroy$))
              .subscribe((payload) => {
                const message = JSON.parse(payload.data);
                if (message.type === 'joinRoom') {
                  if (message.status !== true) {
                    // Delete the stored name and redirect to the login page
                    localStorage.removeItem('user_name');
                    this.router.navigateByUrl('/');
                    window.location.reload();
                    this.initialized = true;
                    return;
                  }
                  this.websocketService.register(storedName, 'idk');
                } else if (message.type === 'register') {
                  if (message.status !== 'true') {
                    // Delete the stored name and redirect to the login page
                    localStorage.removeItem('user_name');
                    this.router.navigateByUrl('/');
                    window.location.reload();
                    this.initialized = true;
                    return;
                  }
                  this.router.navigateByUrl(RoutePaths.queue);
                  this.initialized = true;
                }
              });
          });
      } else {
        // Delete the stored name and redirect to the login page
        localStorage.removeItem('user_name');
        this.router.navigateByUrl('/');
        window.location.reload();
        this.initialized = true;
      }
    }
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
