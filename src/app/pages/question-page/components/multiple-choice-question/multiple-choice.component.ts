import {
  AfterContentChecked, AfterViewChecked,
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input, OnInit,
  Output, Renderer2,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import textFit from 'textfit'
@Component({
  selector: 'app-multiple-choice',
  standalone: true,
  imports: [CommonModule, CommonModule],
  template: `<div class="container" >
    <div #titleParent *ngIf="readonly && !imageUrl" class="title pulse"><div class="hidden"  [ngClass]="{'fadeIn': true}">{{question}}</div></div>
    <div *ngIf="imageUrl && readonly" class="image">
      <img [src]="imageUrl">
    </div>
    <div class="answers" *ngIf="!readonly" #answersContainer>
      <div class="answer" *ngFor="let answer of answers">
          <button class="button answer-button" 
                  [ngClass]="{selected: answer === selectedAnswer, readonly: readonly}"
                  [disabled]="selectedAnswer !== undefined"
                  (click)="answerQuestion(answer)">{{answer}}</button>
      </div>
    </div>
  </div>`,
  styleUrl: './multiple-choice.component.scss'
})
export class MultipleChoiceComponent implements AfterViewInit{
  public selectedAnswer: string | undefined;
  @Input()
  public question: string | undefined;

  @Input()
  public readonly: boolean = false;

  @Input()
  public answers: string[] = [];
  @Input()
  public imageUrl: string | undefined

  @Output()
  public answer: EventEmitter<string> = new EventEmitter();

  @ViewChild('answersContainer') outputContainer: ElementRef | undefined;
  constructor(){
  }
  public answerQuestion(answer: string): void {
    if (this.readonly) {
      return;
    }
    this.selectedAnswer = answer;
    this.answer.emit(answer);
  }

  ngAfterViewInit(): void {
    textFit(document.getElementsByClassName('answer-button'));
    textFit(document.getElementsByClassName('.title-content'));
  }
}