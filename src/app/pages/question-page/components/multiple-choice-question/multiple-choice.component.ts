import {AfterContentChecked, Component, EventEmitter, Input, Output} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-multiple-choice',
  standalone: true,
  imports: [CommonModule, CommonModule],
  template: `<div class="container" >
    <div #titleParent *ngIf="readonly" class="title pulse"><div class="hidden"  [ngClass]="{'fadeIn': true}">{{question}}</div></div>
    <div class="answers" *ngIf="!readonly">
      <div class="answer" *ngFor="let answer of answers">
          <button class="button" [ngClass]="{selected: answer === selectedAnswer, readonly: readonly}" [disabled]="selectedAnswer !== undefined" (click)="answerQuestion(answer)" >{{answer}}</button>
      </div>
    </div>
  </div>`,
  styleUrl: './multiple-choice.component.scss'
})
export class MultipleChoiceComponent {
  public selectedAnswer: string | undefined;
  @Input()
  public question: string | undefined;

  @Input()
  public readonly: boolean = false;
  
  @Input()
  public answers: string[] = [];

  @Output()
  public answer: EventEmitter<string> = new EventEmitter();
  constructor(){
  }
  public answerQuestion(answer: string): void {
    if (this.readonly) {
      return;
    }
    this.selectedAnswer = answer;
    this.answer.emit(answer);
  }
}