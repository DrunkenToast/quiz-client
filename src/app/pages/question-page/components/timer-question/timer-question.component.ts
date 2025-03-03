import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-timer-question',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="container" (click)="containerClick()">
    <ng-container *ngIf="readonly">
      <div #titleParent class="title pulse">
        <div class="hidden" [ngClass]="{ fadeIn: true }">{{ label }}</div>
        <h1>{{ time }}</h1>
      </div>
    </ng-container>
    <div *ngIf="!readonly" (click)="getCat()">
      <p>nothing to do here.. click if you're bored</p>
      <img *ngIf="randomCatImageUrl" [src]="randomCatImageUrl" />
    </div>
  </div>`,
  styleUrls: ['timer-question.component.scss'],
})
export class TimerQuestionComponent implements OnInit, OnDestroy {
  @Input() public readonly: boolean | undefined;
  @Input() public label: string | undefined;
  @Input() public time: number = 0; // Time in seconds
  @ViewChild('audioControl') audioControl: any;
  @Output() public next: EventEmitter<void> = new EventEmitter();

  public randomCatImageUrl: string | undefined;
  private countdownInterval: any;
  private audio: HTMLAudioElement;

  constructor(private cdRef: ChangeDetectorRef) {
    this.audio = new Audio('assets/sounds/end.m4a');
  }

  ngOnInit() {
    if (this.time > 0) {
      this.startCountdown();
    }
  }

  ngOnDestroy() {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }

  public containerClick() {
    if (this.readonly) {
      this.next.emit();
    }
  }

  public async getCat(): Promise<void> {
    const res = await fetch('https://api.thecatapi.com/v1/images/search');
    this.randomCatImageUrl = (await res.json())[0].url;
  }

  private startCountdown(): void {
    this.countdownInterval = setInterval(() => {
      if (this.time > 0) {
        this.time--;
        this.cdRef.detectChanges();
      } else if (this.time === 0) {
        this.audio.play();
        this.audio.play();
        this.audio.play();
        clearInterval(this.countdownInterval);
      }
    }, 1000);
  }
}
