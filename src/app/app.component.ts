import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { WebsocketService } from './service/websocket.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
    template: `<div>
      <router-outlet></router-outlet>
</div>`,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(websocketService: WebsocketService, router: Router) {
    if (websocketService.name === undefined) {
      // router.navigateByUrl('/')
    }
  }
}
