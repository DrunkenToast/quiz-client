import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MultipleChoiceComponent } from './components/multiple-choice-question/multiple-choice.component';
import { GameService } from '../../service/game.service';
import { WebsocketService } from '../../service/websocket.service';

@Component({
  selector: 'app-question-page',
  standalone: true,
  imports: [CommonModule, MultipleChoiceComponent],
  template: `<div class="page-container">
      <div [ngSwitch]="currentQuestion.type" *ngIf="currentQuestion" style="height: 100%;">
        <div *ngSwitchCase="QuestionType.MultipleChoice" style="height: 100%;">
          <app-multiple-choice [awnsers]="currentQuestion.answers" [question]="currentQuestion.label" [readonly]="readonly"></app-multiple-choice>
        </div>
      </div>
     </div>`,
  styleUrl: './question-page.component.scss'
})
export class QuestionPageComponent {
  public QuestionType = QuestionType;
  public readonly: boolean = true;
  public currentQuestion: MultipleChoiceQuestion | undefined; 
  constructor(private gameService: GameService, private websocketService: WebsocketService) {
    this.readonly = this.gameService.isHost;
    this.websocketService.getCurrentQuestion();
    this.websocketService.onMessage().subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'currentQuestion') {
        this.currentQuestion = message.question
      }
    })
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