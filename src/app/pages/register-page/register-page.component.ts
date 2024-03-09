import {Component, OnDestroy} from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import { Router, RouterModule } from '@angular/router';
import { RoutePaths, routes } from '../../app.routes';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {Subject, switchMap, takeUntil, takeWhile} from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, CommonModule],
  template: `<div class="page-container">
    <div class="spacer"></div>
    <form class="form" [formGroup]=registrationForm>
      <input formControlName="name" type="text" placeholder="Name" [maxlength]="15" (blur)="onNameBlur()">
      <div>Tap the image below to switch profile pictures</div>
      <div class="profile-picture" (click)="getRandomProfilePictureIndex()"><img [src]="'/assets/chickens/' + currentProfileIndex + '.jpg'" alt=""></div>
      <button class="register-button" (mousedown)="register()" [disabled]="!registrationForm.valid">REGISTER</button>
      <div *ngIf="error !== ''">{{error}}</div>
    </form>
    <div class="spacer"></div>
    <div class="spacer"></div>

  </div>`,
  styleUrl: './register-page.component.scss'
})
export class RegisterPageComponent  implements OnDestroy {
  private destroy$ = new Subject<void>();

  public error = "";
  public currentProfileIndex = 1;
  registrationForm = new FormGroup({
    name: new FormControl("", Validators.required),
  });
  
  constructor(private websocketService: WebsocketService,  private router: Router) {
    this.getRandomProfilePictureIndex()
    this.websocketService.onMessage().pipe(takeUntil(this.destroy$)).subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'register') {
        if (message.status === 'true') {
          this.websocketService.setName(this.registrationForm.controls.name.value!)
          this.router.navigateByUrl(RoutePaths.queue)
        } else {
          this.error = 'Username already exists'
        }
      }
    })
    setTimeout(() => {
      window.scrollTo(1, 1); // values are x,y-offset
    }, 0);
  }

  public getRandomProfilePictureIndex(): void {
    this.currentProfileIndex = Math.floor(Math.random() * 17) + 1;
  }
  public onNameBlur(): void {
    setTimeout(() => {
      window.scrollTo(1, 1); // values are x,y-offset
    }, 0)
  }
  public async register(): Promise<void> {
    if (!this.registrationForm.controls.name.value)
      return;
    if (this.registrationForm.controls.name.value === 'cheaterr') {
      this.router.navigateByUrl(RoutePaths.cheater);
    } else {
      this.websocketService.register(this.registrationForm.controls.name.value, this.currentProfileIndex.toString())
    }

  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
