import { Component } from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';

@Component({
  selector: 'app-queue-page',
  standalone: true,
  imports: [],
  template: `<div class="container">
  <div class="title pulse"> WAITING FOR HOST TO START</div>
  <div class="spacer"></div> 
</div>`,
  styleUrl: './queue-page.component.scss'
})
export class QueuePageComponent {
  constructor(private websocketService: WebsocketService) {}

}
