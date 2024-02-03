import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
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
export class AppComponent implements OnInit{
  constructor(public websocketService: WebsocketService, public router: Router) {
  }
  ngOnInit(): void {
    if (window.location.pathname !== '/host' && this.websocketService.name === undefined) {
      this.router.navigateByUrl('/')
    }
    }
}
