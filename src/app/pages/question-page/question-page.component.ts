import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MultipleChoiceComponent} from './components/multiple-choice-question/multiple-choice.component';
import {
  CommonQuestion,
  GameService,
  MapQuestion,
  MultipleChoiceQuestion,
  QuestionType
} from '../../service/game.service';
import {WebsocketService} from '../../service/websocket.service';
import {Router, RouterModule} from "@angular/router";
import {routePaths} from "../../app.routes";
import {MapComponent} from './components/map-question/map.component';
import {ImageComponent} from "./components/image-question/image.component";

@Component({
  selector: 'app-question-page',
  standalone: true,
  imports: [CommonModule, MultipleChoiceComponent, RouterModule, MapComponent, ImageComponent],
  template: `<div class="page-container" *ngIf="currentQuestion">
                    <app-multiple-choice  *ngIf="currentQuestionType === QuestionType.MultipleChoice" (answer)="answerQuestion($event)" [answers]="getMultipleChoiceAnswers(currentQuestion)" [question]="currentQuestion.label" [readonly]="readonly"></app-multiple-choice>
                   <app-map-question *ngIf="currentQuestionType === QuestionType.Map" [question]="currentQuestion.label"  (answer)="answerQuestion($event)" [readonly]="readonly"></app-map-question>
                   <app-image-question *ngIf="currentQuestionType === QuestionType.Image" [readonly]="readonly" (guess)="guesse()"></app-image-question>
  </div>`,
  styleUrl: './question-page.component.scss'
})
export class QuestionPageComponent {
  public QuestionType = QuestionType;
  public GameService = GameService;
  public currentQuestionType: QuestionType | undefined;
  public readonly: boolean = true;
  public currentQuestion: MultipleChoiceQuestion | MapQuestion | undefined;

  constructor(private gameService: GameService, private websocketService: WebsocketService, private router: Router) {
    this.readonly = this.gameService.isHost;
    this.websocketService.getCurrentQuestion();
    this.websocketService.onMessage().subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'currentQuestion') {
        this.currentQuestion = message.question
        if (GameService.isMultipleChoiceQuestion(message.question)) {
          this.currentQuestionType = QuestionType.MultipleChoice
        }
        if (GameService.isMapQuestion(message.question)) {
          this.currentQuestionType = QuestionType.Map
        }
        if (GameService.isImageQuestion(message.question)) {
          this.currentQuestionType = QuestionType.Image
        }
      }
      if (message.type === 'allPlayersAnswered') {
        this.router.navigateByUrl(routePaths.host);
      }
    })
  }

  // Guessing notifies other clients you have guessed and will stop time events.
  public guesse() {
    this.websocketService.guesse();
  }

  // AnswerQuestion will send a message to the API with the selected answer. If all player answered then we will receive an event
  public answerQuestion(answer: any): void {
    this.websocketService.answerQuestion(answer);
  }
  public getMultipleChoiceAnswers(question: CommonQuestion): string[] {
    return (question as MultipleChoiceQuestion).answers
  }
}
