import {AfterContentChecked, Component, EventEmitter, Input, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ng2FittextModule } from 'ng2-fittext';

@Component({
  selector: 'app-multiple-choice',
  standalone: true,
  imports: [CommonModule, Ng2FittextModule, CommonModule],
  template: `<div class="container" >
    <div #titleParent class="title pulse"><div class="hidden"  [ngClass]="{'fadeIn': showQuestion}" [fittext]="true" [container]="titleParent" [modelToWatch]="showQuestion">{{question}}</div></div>
      <div class="spacer"></div>
      <div class="answers">
        <div class="answer" *ngFor="let answer of answers">
            <button class="button" [ngClass]="{selected: answer === selectedAnswer, readonly: readonly}" [disabled]="selectedAnswer !== undefined" (click)="answerQuestion(answer)" >{{answer}}</button>
        </div>
      </div>
      <div class="footer" *ngIf="!readonly">
        Waiting for other players
      </div>
  </div>`,
  styleUrl: './multiple-choice.component.scss'
})
export class MultipleChoiceComponent implements AfterContentChecked {
  public showQuestion: boolean = false;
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
  ngAfterContentChecked(): void {
        setTimeout(() => {
          this.showQuestion = true
        },500)
  }
}