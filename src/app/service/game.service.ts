import { Injectable } from '@angular/core';
import { WebsocketService } from './websocket.service';
import { Observable, Subject, take } from 'rxjs';
import {ImageDistortionType} from "../pages/question-page/components/image-question/image.component";

@Injectable({
  providedIn: 'root',
})
export class GameService {
  public isHost: boolean = false;
  public roomCode: string | undefined;
  constructor(){
  }
  enableHost(): void {
    this.isHost = true;
  }
  setRoomCode(code: string): void {
    this.roomCode = code;
  }
  public static isMultipleChoiceQuestion(question: CommonQuestion): question is MultipleChoiceQuestion {
    return question.type === QuestionType.MultipleChoice;
  }
  public static isMultipleChoiceBuzzerQuestion(question: CommonQuestion): question is MultipleChoiceBuzzerQuestion {
    return question.type === QuestionType.MultipleChoiceBuzzer;
  }
  public static isMapQuestion(question: CommonQuestion): question is MapQuestion {
    return question.type === QuestionType.Map;
  }
  public static isImageQuestion(question: CommonQuestion): question is MapQuestion {
    return question.type === QuestionType.Image;
  }
  public static isHostDecides(question: CommonQuestion): question is HostDecidesQuestion {
    return question.type === QuestionType.HostDecides;
  }
}

export interface PlayerData {
  score: number;
  lastPulse: number;
  connected: boolean;
  name: string;
  profilePictureId: string;
  hasGuessed?: boolean;
  lastScoreAdjustment?: number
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
  MultipleChoiceBuzzer,
  Map,
  Image,
  HostDecides,
}

export interface CommonQuestion {
  type: QuestionType;
  label: string;
}

export interface HostDecidesQuestion extends CommonQuestion {
  type: QuestionType.HostDecides;
  imageUrl?: string;
  correctAnswer: string;
  blurIntensity?: number;
}

export interface MultipleChoiceQuestion extends CommonQuestion {
  type: QuestionType.MultipleChoice;
  answers: string[];
  correctAnswer: string;
  imageUrl?: string;
}

export enum MapScoringType {
  closest,
  radius,
}
export interface MapQuestion extends CommonQuestion {
  type: QuestionType.Map;
  scoringType: MapScoringType;
  correctAnswer: { long: number, lat: number };
}
export interface ImageQuestion extends CommonQuestion {
  type: QuestionType.Image;
  imageUrl: string;
  distortion: ImageDistortionType;
}
interface MultipleChoiceBuzzerQuestion extends CommonQuestion {
  type: QuestionType.MultipleChoiceBuzzer;
}