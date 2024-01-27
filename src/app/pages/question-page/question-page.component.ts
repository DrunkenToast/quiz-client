import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MultipleChoiceComponent } from './components/multiple-choice-question/multiple-choice.component';
import { GameService } from '../../service/game.service';
import { WebsocketService } from '../../service/websocket.service';
import {Router, RouterModule} from "@angular/router";
import {routePaths} from "../../app.routes";

@Component({
  selector: 'app-question-page',
  standalone: true,
  imports: [CommonModule, MultipleChoiceComponent, RouterModule],
  template: `<div class="page-container">
        <div [ngSwitch]="currentQuestion.type" *ngIf="currentQuestion" style="height: 100%;">
          <div *ngSwitchCase="QuestionType.MultipleChoice" style="height: 100%;">
            <app-multiple-choice (answer)="answerMultipleChoiceQuestion($event)" [answers]="currentQuestion.answers" [question]="currentQuestion.label" [readonly]="readonly"></app-multiple-choice>
          </div>
        </div>
     </div>`,
  styleUrl: './question-page.component.scss'
})
export class QuestionPageComponent {
  public QuestionType = QuestionType;
  public readonly: boolean = true;
  public currentQuestion: MultipleChoiceQuestion | undefined;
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

  public answerMultipleChoiceQuestion(answer: string): void {
    this.websocketService.answerQuestion(answer);
  }
}

enum QuestionType {
  MultipleChoice,
  Buzzer,
  Map
}
interface Question {
  type: QuestionType;
}
interface MultipleChoiceQuestion extends Question {
  label: string;
  answers: string[];
  correctAnswer: string; // Remove this one when sending to client
}