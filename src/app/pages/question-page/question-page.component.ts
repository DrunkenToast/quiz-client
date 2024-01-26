import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MultipleChoiceComponent } from './components/multiple-choice-question/multiple-choice.component';

@Component({
  selector: 'app-question-page',
  standalone: true,
  imports: [CommonModule, MultipleChoiceComponent],
  template: `<div class="page-container">
      <app-multiple-choice [question]="'Does this component work?'" [awnsers]="['YES', 'NO', 'MAYBE']"></app-multiple-choice>
     </div>`,
  styleUrl: './question-page.component.scss'
})
export class QuestionPageComponent {
  constructor(){}
}

enum QuestionType {
  MultipleChoice,
  Buzzer,
  Map
}