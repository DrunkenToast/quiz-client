import { Routes } from '@angular/router';
import { RegisterPageComponent } from './pages/register-page/register-page.component';
import { QueuePageComponent } from './pages/queue-page/queue-page.component';
import { QuestionPageComponent } from './pages/question-page/question-page.component';

export class routePaths {
    public static queue = 'queue'
    public static question = 'question'
}

export const routes: Routes = [
    { path: routePaths.queue, component: QueuePageComponent },
    { path: routePaths.question, component: QuestionPageComponent },
    { path: '**', component: RegisterPageComponent },
];
