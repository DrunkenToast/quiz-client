import { Injectable } from '@angular/core';
import { WebsocketService } from './websocket.service';
import { Observable, Subject, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  public players: PlayerData[] = [];
  private waitingForAnswers: Subject<boolean> = new Subject<boolean>();
  private waitingForNextQuestion: Subject<boolean> = new Subject<boolean>();
  private gameStateChanged: Subject<GameState> = new Subject<GameState>();
  public isHost: boolean = false;

  constructor(websocketService: WebsocketService){
    websocketService.connectionSubject.subscribe(connected => {
      websocketService.onMessage().subscribe(payload => {
        const message = JSON.parse(payload.data);
        if (message.type === 'playerList') {
          this.players = message.playerList;
        }
        if (message.type === 'gameState') {
          this.gameStateChanged.next(message.status);
          if (message.status === GameState.waiting_for_answers) {
            this.waitingForAnswers.next(message.status === GameState.waiting_for_answers);
          }
          if (message.status === GameState.waiting_for_question) {
            this.waitingForNextQuestion.next(message.status === GameState.waiting_for_question);
          }
        }
      })
    })
  }
  getIsWaitingForAnswers(): Observable<boolean> {
    return this.waitingForAnswers.asObservable();
  }
  getGameStateChanged(): Observable<GameState> {
    return this.gameStateChanged.asObservable();
  }
  getIsWaitingForNextQuestion(): Observable<boolean> {
    return this.waitingForNextQuestion.asObservable();
  }
  enableHost(): void {
    this.isHost = true;
  }
  public static isMultipleChoiceQuestion(question: CommonQuestion): question is MultipleChoiceQuestion {
    return question.type === QuestionType.MultipleChoice;
  }
  public static isMapQuestion(question: CommonQuestion): question is MapQuestion {
    return question.type === QuestionType.Map;
  }
  public static isImageQuestion(question: CommonQuestion): question is MapQuestion {
    return question.type === QuestionType.Image;
  }
}

export interface PlayerData {
  score: number;
  lastPulse: number;
  connected: boolean;
  name: string;
  profilePictureId: string;
}
export enum GameState {
  'waiting_to_start' = 'waiting_to_start',
  'waiting_for_question' = 'waiting_for_question',
  'waiting_for_answers' = 'waiting_for_answers',
  'stopped' = 'stopped',
  'finished' = 'finished',
}
export enum QuestionType {
  MultipleChoice,
  Buzzer,
  Map,
  Image
}

export interface CommonQuestion {
  type: QuestionType;
  label: string;
}

export interface MultipleChoiceQuestion extends CommonQuestion {
  type: QuestionType.MultipleChoice;
  answers: string[];
  correctAnswer: string;
}

export interface MapQuestion extends CommonQuestion {
  type: QuestionType.Map;
  correctAnswer: { long: number, lat: number };
}
