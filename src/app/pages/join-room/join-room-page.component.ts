import {Component, OnDestroy, ViewChild, ElementRef, OnInit} from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import { Router } from '@angular/router';
import { RoutePaths } from '../../app.routes';
import {Subject, takeUntil} from 'rxjs';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
declare var particlesJS: any;

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [FormsModule, CommonModule],
  styleUrls: ['./join-room-page.component.scss'],
  template: `
    <div class="page-container">
      <div id="particles-js" style="position: absolute; width: 100%; height: 100%;"></div>

      <div class="pulse title" (click)="onJoinRoomClicked()">Join room!</div>
        <div class="code-container">
          <input type="text" maxlength="1" [autocapitalize]="'off'" [(ngModel)]="code[0]" (input)="focusNext($event, input2)" #input1>
          <input type="text" maxlength="1" [autocapitalize]="'off'" [(ngModel)]="code[1]" (input)="focusNext($event, input3)" #input2>
          <input type="text" maxlength="1" [autocapitalize]="'off'" [(ngModel)]="code[2]" (input)="focusNext($event, input4)" #input3>
          <input type="text" maxlength="1" [autocapitalize]="'off'" [(ngModel)]="code[3]" (input)="joinRoom()" #input4>
        </div>
      {{ error }}
    </div>
  `
})
export class JoinRoomPageComponent implements OnDestroy, OnInit {
  private destroy$ = new Subject<void>();

  public error = '';
  public code = ['', '', '', ''];

  @ViewChild('input1') input1: ElementRef<HTMLInputElement> | undefined;
  @ViewChild('input2') input2: ElementRef<HTMLInputElement> | undefined;
  @ViewChild('input3') input3: ElementRef<HTMLInputElement> | undefined;
  @ViewChild('input4') input4: ElementRef<HTMLInputElement> | undefined;

  constructor(private websocketService: WebsocketService, private router: Router) {
    this.websocketService.connect().pipe(takeUntil(this.destroy$)).subscribe(connected => {});
    this.websocketService.onMessage().pipe(takeUntil(this.destroy$)).subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'joinRoom') {
        if (message.status === true) {
          this.router.navigateByUrl(RoutePaths.register);
        } else {
          this.error = 'Room not found';
          this.code = ['', '', '', '']
          this.input1?.nativeElement.focus();
        }
      }
    });
  }

  public hostcounter = 0;
  onJoinRoomClicked() {
    this.hostcounter++;
    if (this.hostcounter > 10) {
      this.router.navigateByUrl(RoutePaths.host);
    }
  }

  focusNext(event: Event, nextElement: HTMLInputElement | undefined): void {
    event.preventDefault();
    const nextInput = nextElement
    if (nextInput) {
      nextInput.focus({preventScroll: true});
    }
  }

  joinRoom(): void {
    const roomCode = this.code.join('');
    this.websocketService.joinRoom(roomCode)
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngOnInit(): void {
    particlesJS("particles-js", {
      "particles": {
        "number": {
          "value": 355,
          "density": {
            "enable": true,
            "value_area": 789.1476416322727
          }
        },
        "color": {
          "value": "#ffffff"
        },
        "shape": {
          "type": "circle",
          "stroke": {
            "width": 0,
            "color": "#000000"
          },
          "polygon": {
            "nb_sides": 5
          },
          "image": {
            "src": "img/github.svg",
            "width": 100,
            "height": 100
          }
        },
        "opacity": {
          "value": 0.48927153781200905,
          "random": false,
          "anim": {
            "enable": true,
            "speed": 0.2,
            "opacity_min": 0,
            "sync": false
          }
        },
        "size": {
          "value": 2,
          "random": true,
          "anim": {
            "enable": true,
            "speed": 2,
            "size_min": 0,
            "sync": false
          }
        },
        "line_linked": {
          "enable": false,
          "distance": 150,
          "color": "#ffffff",
          "opacity": 0.4,
          "width": 1
        },
        "move": {
          "enable": true,
          "speed": 0.2,
          "direction": "none",
          "random": true,
          "straight": false,
          "out_mode": "out",
          "bounce": false,
          "attract": {
            "enable": false,
            "rotateX": 600,
            "rotateY": 1200
          }
        }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": {
          "onhover": {
            "enable": true,
            "mode": "bubble"
          },
          "onclick": {
            "enable": true,
            "mode": "push"
          },
          "resize": true
        },
        "modes": {
          "grab": {
            "distance": 400,
            "line_linked": {
              "opacity": 1
            }
          },
          "bubble": {
            "distance": 83.91608391608392,
            "size": 1,
            "duration": 3,
            "opacity": 1,
            "speed": 3
          },
          "repulse": {
            "distance": 200,
            "duration": 0.4
          },
          "push": {
            "particles_nb": 4
          },
          "remove": {
            "particles_nb": 2
          }
        }
      },
      "retina_detect": true
    });
  }
}
