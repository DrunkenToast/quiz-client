import { Routes } from '@angular/router';
import { RegisterPageComponent } from './pages/register-page/register-page.component';
import { QueuePageComponent } from './pages/queue-page/queue-page.component';
import { QuestionPageComponent } from './pages/question-page/question-page.component';
import { HostPageComponent } from './pages/host/host-page.component';
import { OverviewPageComponent } from './pages/overview/overview-page.component';
import { NotFoundPageComponent } from './pages/notFound/not-found-page.component';
import { JoinRoomPageComponent } from './pages/join-room/join-room-page.component';
import { CheaterPage } from './pages/cheater/cheater-page.component';
import { VictoryPage } from './pages/victory/victory-page.component';

export class RoutePaths {
    public static cheater = 'cheater';
    public static queue = 'queue';
    public static question = 'question';
    public static host = 'host';
    public static overview = 'overview';
    public static joinRoom = 'join-room';
    public static register = 'register';
    public static victory = 'victory';
    public static notFound = 'notFound';
}

export const routes: Routes = [
    { path: RoutePaths.victory, component: VictoryPage },
    { path: RoutePaths.overview, component: OverviewPageComponent },
    { path: RoutePaths.cheater, component: CheaterPage },
    { path: RoutePaths.host, component: HostPageComponent },
    { path: RoutePaths.queue, component: QueuePageComponent },
    { path: RoutePaths.question, component: QuestionPageComponent },
    { path: RoutePaths.register, component: RegisterPageComponent },
    { path: RoutePaths.joinRoom, component: JoinRoomPageComponent },
    { path: '**', component: NotFoundPageComponent },
];
