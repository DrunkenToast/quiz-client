import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MultipleChoiceComponent } from './components/multiple-choice-question/multiple-choice.component';
import { GameService, MapQuestion, MultipleChoiceQuestion, QuestionType } from '../../service/game.service';
import { WebsocketService } from '../../service/websocket.service';
import {Router, RouterModule} from "@angular/router";
import {routePaths} from "../../app.routes";
import { MapComponent } from './components/map-question/map.component';

@Component({
  selector: 'app-question-page',
  standalone: true,
  imports: [CommonModule, MultipleChoiceComponent, RouterModule, MapComponent],
  template: `<div class="page-container" *ngIf="currentQuestion">
            <app-multiple-choice *ngIf="GameService.isMultipleChoiceQuestion(currentQuestion)" (answer)="answerQuestion($event)" [answers]="currentQuestion.answers" [question]="currentQuestion.label" [readonly]="readonly"></app-multiple-choice>
            <app-map-question  *ngIf="GameService.isMapQuestion(currentQuestion)"  [question]="currentQuestion.label"></app-map-question>
     </div>`,
  styleUrl: './question-page.component.scss'
})
export class QuestionPageComponent {
  public QuestionType = QuestionType;
  public GameService = GameService;
  public readonly: boolean = true;
  public currentQuestion: MultipleChoiceQuestion | MapQuestion | undefined;
  constructor(private gameService: GameService, private websocketService: WebsocketService, private router: Router) {
    this.readonly = this.gameService.isHost;
    this.websocketService.getCurrentQuestion();
    this.websocketService.onMessage().subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'currentQuestion') {
        this.currentQuestion = message.question
      }
      if (message.type === 'allPlayersAnswered') {
        this.router.navigateByUrl(routePaths.host);
      }
    })
  }

  public answerQuestion(answer: string): void {
    this.websocketService.answerQuestion(answer);
  }
}
