import { AfterContentChecked, Component, Input } from '@angular/core';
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
        <div class="awnser" *ngFor="let awnser of awnsers">
            <button class="button" [ngClass]="{selected: awnser === selectedAwnser, readonly: readonly}" [disabled]="selectedAwnser !== undefined" (click)="awnserQuestion(awnser)" >{{awnser}}</button>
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
  public selectedAwnser: string | undefined;
  @Input()
  public question: string | undefined;

  @Input()
  public readonly: boolean = false;
  
  @Input()
  public awnsers: string[] = [];
  
  constructor(){
  }
  public awnserQuestion(awnser: string): void {
    if (this.readonly) {
      return;
    }
    this.selectedAwnser = awnser;
  }
  ngAfterContentChecked(): void {
        setTimeout(() => {
          this.showQuestion = true
        },500)
  }
}