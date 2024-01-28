import { Component } from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import { Router, RouterModule } from '@angular/router';
import { routePaths, routes } from '../../app.routes';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, CommonModule],
  template: `<div class="page-container">
    <div class="logo-container"><img class="logo" src="/assets/logo.jpg"></div>
    <form class="form" [formGroup]=registrationForm>
      <input formControlName="name" type="text" placeholder="Name">
      <div>Tap the image below to switch profile pictures</div>
      <div class="profile-picture" (click)="getRandomProfilePictureIndex()"><img [src]="'/assets/chickens/' + currentProfileIndex + '.jpg'" alt=""></div>
      <button class="register-button" (click)="register()" [disabled]="!registrationForm.valid">REGISTER</button>
      <div *ngIf="error !== ''">{{error}}</div>
    </form>
  </div>`,
  styleUrl: './register-page.component.scss'
})
export class RegisterPageComponent {
  public error = "";
  public currentProfileIndex = 1;
  registrationForm = new FormGroup({
    name: new FormControl("", Validators.required),
  });
  
  constructor(private websocketService: WebsocketService,  private router: Router) {
    this.getRandomProfilePictureIndex()
    this.websocketService.connect().subscribe(connected => {})
    this.websocketService.onMessage().subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'register') {
        if (message.status === 'true') {
          this.websocketService.setName(this.registrationForm.controls.name.value!)
          this.router.navigateByUrl(routePaths.queue)
        } else {
          this.error = 'Username already exists'
        }
      }
    })
  }

  public getRandomProfilePictureIndex(): void {
    this.currentProfileIndex = Math.floor(Math.random() * 17) + 1;
  }
  public register(): void {
    if (!this.registrationForm.controls.name.value)
      return;
    this.websocketService.register(this.registrationForm.controls.name.value, this.currentProfileIndex.toString())
 
  }
}
