import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { GameService } from './service/game.service';
import { WebsocketService } from './service/websocket.service';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), GameService, WebsocketService],
};
