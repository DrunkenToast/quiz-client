import { Routes } from '@angular/router';
import { RegisterPageComponent } from './pages/register-page/register-page.component';
import { QueuePageComponent } from './pages/queue-page/queue-page.component';

export class routePaths {
    public static queue = 'queue'
}

export const routes: Routes = [
    { path: routePaths.queue, component: QueuePageComponent },
    { path: '**', component: RegisterPageComponent },
];
