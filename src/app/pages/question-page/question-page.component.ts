import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { RoutePaths } from '../../app.routes';
import {
  CommonQuestion,
  GameService,
  HostDecidesQuestion,
  ImageQuestion,
  MapQuestion,
  MultipleChoiceQuestion,
  PlayerData,
  QuestionType,
  SoundQuestion,
  TimerQuestion,
} from '../../service/game.service';
import { WebsocketService } from '../../service/websocket.service';
import { PlayerimageComponent } from '../queue-page/components/player-image.component';
import { HostDecidesComponent } from './components/host-decides/host-decides.component';
import {
  ImageComponent,
  ImageDistortionType,
} from './components/image-question/image.component';
import { MapComponent } from './components/map-question/map.component';
import { MultipleChoiceBuzzerComponent } from './components/multiple-choice-buzzer-question/multiple-choice-buzzer.component';
import { MultipleChoiceComponent } from './components/multiple-choice-question/multiple-choice.component';
import { SoundQuestionComponent } from './components/sound-question/sound-question.component';
import { TimerQuestionComponent } from './components/timer-question/timer-question.component';

@Component({
  selector: 'app-question-page',
  standalone: true,
  imports: [
    CommonModule,
    MultipleChoiceComponent,
    MultipleChoiceBuzzerComponent,
    RouterModule,
    MapComponent,
    ImageComponent,
    PlayerimageComponent,
    HostDecidesComponent,
    SoundQuestionComponent,
    TimerQuestionComponent,
  ],
  template: ` <div class="page-container" *ngIf="currentQuestion">
    <app-multiple-choice
      *ngIf="currentQuestionType === QuestionType.MultipleChoice"
      (answer)="answerQuestion($event)"
      [answers]="getMultipleChoiceAnswers(currentQuestion)"
      [question]="currentQuestion.label"
      [readonly]="readonly"
      [imageUrl]="getImageQuestionUrl(currentQuestion)"
    ></app-multiple-choice>
    <app-multiple-choice-buzzer
      *ngIf="currentQuestionType === QuestionType.MultipleChoiceBuzzer"
      (hasGuessedCorrect)="hasGuessedCorrect($event)"
      [guessingPlayer]="guessingPlayer"
      (guess)="guesse()"
      [question]="currentQuestion.label"
      [readonly]="readonly"
    ></app-multiple-choice-buzzer>
    <app-map-question
      *ngIf="currentQuestionType === QuestionType.Map"
      [question]="currentQuestion.label"
      (answer)="answerQuestion($event)"
      [readonly]="readonly"
    ></app-map-question>
    <app-image-question
      *ngIf="currentQuestionType === QuestionType.Image"
      [guessingPlayer]="guessingPlayer"
      [label]="currentQuestion.label"
      [readonly]="readonly"
      (guess)="guesse()"
      [imageUrl]="getImageQuestionUrl(currentQuestion)"
      [distortion]="getImageQuestionDistrotion(currentQuestion)"
      (hasGuessedCorrect)="hasGuessedCorrect($event)"
    ></app-image-question>
    <app-host-decides-question
      *ngIf="currentQuestionType === QuestionType.HostDecides"
      [label]="currentQuestion.label"
      [readonly]="readonly"
      [imageUrl]="getImageQuestionUrl(currentQuestion)"
      [distortionIntensity]="getBlurIntensity(currentQuestion)"
      (next)="goToOverview()"
    ></app-host-decides-question>
    <app-timer-question
      *ngIf="currentQuestionType === QuestionType.Timer"
      [label]="currentQuestion.label"
      [time]="getTimerQuestionTime(currentQuestion)"
      [readonly]="readonly"
      (next)="goToOverview()"
    ></app-timer-question>
    <app-sound-question
      *ngIf="currentQuestionType === QuestionType.Sound"
      [label]="currentQuestion.label"
      [soundUrl]="getSoundUrl(currentQuestion)"
      [readonly]="readonly"
      (guess)="guesse()"
      [guessingPlayer]="guessingPlayer"
      (hasGuessedCorrect)="hasGuessedCorrect($event)"
    >
    </app-sound-question>
    <div
      class="footer"
      *ngIf="
        readonly &&
        remainingPlayers &&
        remainingPlayers.length > 0 &&
        currentQuestionType !== QuestionType.Image &&
        currentQuestionType !== QuestionType.MultipleChoiceBuzzer
      "
    >
      <app-player-image
        *ngFor="let player of remainingPlayers"
        [player]="player"
      ></app-player-image>
    </div>
  </div>`,
  styleUrl: './question-page.component.scss',
})
export class QuestionPageComponent implements OnDestroy, OnInit {
  private destroy$ = new Subject<void>();
  private tickingAudio: HTMLAudioElement | undefined;
  private dingAudio: HTMLAudioElement | undefined;

  public QuestionType = QuestionType;
  public currentQuestionType: QuestionType | undefined;
  public readonly: boolean = true;
  public currentQuestion:
    | MultipleChoiceQuestion
    | MapQuestion
    | ImageQuestion
    | SoundQuestion
    | TimerQuestion
    | undefined;
  public guessingPlayer: PlayerData | undefined;
  public remainingPlayers: PlayerData[] | undefined;

  constructor(
    private gameService: GameService,
    private websocketService: WebsocketService,
    private router: Router,
  ) {
    this.readonly = this.gameService.isHost;
    this.websocketService.getCurrentQuestion();
    this.websocketService
      .onMessage()
      .pipe(takeUntil(this.destroy$))
      .subscribe((payload) => {
        const message = JSON.parse(payload.data);
        if (message.type === 'currentQuestion') {
          this.currentQuestion = message.question;
          if (GameService.isMultipleChoiceBuzzerQuestion(message.question)) {
            this.currentQuestionType = QuestionType.MultipleChoiceBuzzer;
          }
          if (GameService.isMultipleChoiceQuestion(message.question)) {
            this.currentQuestionType = QuestionType.MultipleChoice;
          }
          if (GameService.isMapQuestion(message.question)) {
            this.currentQuestionType = QuestionType.Map;
          }
          if (GameService.isImageQuestion(message.question)) {
            this.currentQuestionType = QuestionType.Image;
          }
          if (GameService.isHostDecides(message.question)) {
            this.currentQuestionType = QuestionType.HostDecides;
          }
          if (GameService.isSoundQuestion(message.question)) {
            this.currentQuestionType = QuestionType.Sound;
            this.tickingAudio?.pause();
          }
          if (GameService.isTimerQuestion(message.question)) {
            this.currentQuestionType = QuestionType.Timer;
          }
          if (message.question.guessingPlayer) {
            this.guessingPlayer = message.question.guessingPlayer;
          }
        }
        if (message.type === 'allPlayersAnswered') {
          this.router.navigateByUrl(RoutePaths.overview);
        }
        if (message.type === 'playerGuessed') {
          this.guessingPlayer = message.player;
          if (
            this.guessingPlayer !== undefined &&
            this.guessingPlayer !== null
          ) {
            this.dingAudio?.play();
            this.tickingAudio?.pause();
          } else {
            if (
              this.currentQuestion &&
              this.currentQuestion.type !== QuestionType.Sound
            ) {
              this.tickingAudio?.play();
            }
          }
        }
        if (message.type === 'remainingPlayers') {
          this.remainingPlayers = message.players;
        }
      });
  }

  // Guessing notifies other clients you have guessed and will stop time events.
  public guesse() {
    this.websocketService.guesse();
  }
  public goToOverview() {
    this.websocketService.goToOverview();
  }

  public hasGuessedCorrect(isCorrect: boolean) {
    this.websocketService.guesseIsCorrect(isCorrect);
  }

  // AnswerQuestion will send a message to the API with the selected answer. If all player answered then we will receive an event
  public answerQuestion(answer: any): void {
    this.websocketService.answerQuestion(answer);
  }
  public getMultipleChoiceAnswers(question: CommonQuestion): string[] {
    return (question as MultipleChoiceQuestion).answers;
  }
  public getImageQuestionUrl(question: CommonQuestion): string {
    return (question as ImageQuestion).imageUrl;
  }
  public getTimerQuestionTime(question: CommonQuestion): number {
    return (question as TimerQuestion).time;
  }
  public getBlurIntensity(question: CommonQuestion): number | undefined {
    return (question as HostDecidesQuestion).blurIntensity;
  }
  public getImageQuestionDistrotion(
    question: CommonQuestion,
  ): ImageDistortionType {
    return (question as ImageQuestion).distortion;
  }
  public getSoundUrl(question: CommonQuestion): string {
    return (question as SoundQuestion).soundFileUrl;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.tickingAudio) {
      this.tickingAudio.pause();
    }
  }

  ngOnInit(): void {
    if (!this.tickingAudio) {
      if (this.readonly) {
        this.tickingAudio = new Audio();
        this.tickingAudio.src = '/assets/sounds/ticking.mp3';
        this.tickingAudio.loop = true;
        this.tickingAudio.load();
        this.tickingAudio.play();
      }
    } else {
      this.tickingAudio.play();
    }
    if (!this.dingAudio) {
      if (this.readonly) {
        this.dingAudio = new Audio();
        this.dingAudio.src = '/assets/sounds/ding.mp3';
        this.dingAudio.loop = false;
        this.dingAudio.load();
      }
    }
  }
}
