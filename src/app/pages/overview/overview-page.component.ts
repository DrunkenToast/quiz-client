import {AfterContentChecked, Component, OnDestroy, OnInit} from '@angular/core';
import { WebsocketService } from '../../service/websocket.service';
import {GameService, GameState, PlayerData} from '../../service/game.service';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import { PlayerCardComponent } from '../queue-page/components/player-card.component';
import { Router, RouterModule } from '@angular/router';
import { RoutePaths } from '../../app.routes';
import {debounceTime, Subject, takeUntil} from "rxjs";
declare var particlesJS: any;
@Component({
  selector: 'app-overview-page',
  standalone: true,
  imports: [PlayerCardComponent, CommonModule, RouterModule, NgOptimizedImage],
  template: `<div class="page-container">
    <div id="particles-js" style="position: absolute; width: 100%; height: 100%;"></div>
  <div class="title pulse" *ngIf="gameState === GameState.waiting_to_start || isHost">JOIN NOW! <br> ROOM CODE {{roomCode}}</div>
  <div class="title pulse" *ngIf="gameState !== GameState.waiting_to_start && !isHost">CURRENT SCORES</div>
  <div class="cards">
    <div *ngFor="let player of players">
      <app-player-card
        [player]="player"
        (increasePoint)="increaseScore($event)"
      (decreasePoint)="decreaseScore($event)"></app-player-card>
    </div>
  </div>
  <button class="start" (click)="start()" *ngIf="gameState === GameState.waiting_to_start">START</button>
  <button class="start" (click)="nextQuestion()" *ngIf="gameState !== GameState.waiting_to_start && isHost && waitingForNextQuestion && gameState !== GameState.finished ">NEXT QUESTION</button>
  <div *ngIf="isHost && additionUrl !== undefined" class="image-popup">
    <img [src]="'assets/post-questions/' + additionUrl" alt="Popup Image" (click)="closeImagePopup()">
  </div>
  </div>`,
  styleUrl: './overview-page.component.scss'
})
export class OverviewPageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  public players: PlayerData[] = [];
  public gameState: GameState | undefined;
  public isHost: boolean = false;
  public waitingForNextQuestion: boolean = false;
  public roomCode: string | undefined;
  public additionUrl: string | undefined;

  constructor(private websocketService: WebsocketService, private gameService: GameService, private router: Router) {
  }

  public start() {
    this.gameService.enableHost();
    this.websocketService.startGame()
  }
  public nextQuestion() {
    this.websocketService.nextQuestion()
  }
  public increaseScore(name: string) {
    if (this.isHost) {
      this.websocketService.alterPlayerScore(name, 1)
    }
  }
  public decreaseScore(name: string) {
    if (this.isHost){
      this.websocketService.alterPlayerScore(name, -1)
    }
  }

  public closeImagePopup() {
    this.additionUrl = undefined;
  }

  ngOnInit(): void {
    this.startParticles();
    this.isHost = this.gameService.isHost;
    this.roomCode = this.gameService.roomCode;
    this.websocketService.getPlayers();
    this.websocketService.getGameState();
    if (this.isHost) {
      this.websocketService.getOverviewAdditionLink();
    }
    this.websocketService.onMessage().pipe(takeUntil(this.destroy$)).subscribe(payload => {
      const message = JSON.parse(payload.data);
      if (message.type === 'playerList') {
        this.players = message.players.filter((x: PlayerData) => x.connected).sort((a: PlayerData, b: PlayerData) => b.score - a.score);
        this.updateCards();
      }
      if (message.type === 'overviewAddition') {
        this.additionUrl = message.url
      }
      if (message.type === 'gameState') {
        this.gameState = message.status;
        if (message.status === GameState.waiting_for_answers) {
          this.router.navigateByUrl(RoutePaths.question)
        }
        if (message.status === GameState.finished) {
          this.router.navigateByUrl(RoutePaths.victory)
        }
        if (message.status === GameState.waiting_for_question) {
          this.waitingForNextQuestion = true;
        }
      }
    })
  }

  public updateCards(): void {
    setTimeout(() => {
      if (document.getElementsByClassName('cards')[0]) {
        const cards = document.getElementsByClassName('cards')[0].children;
        Array.from(cards).forEach(function(card, index) {
          setTimeout(function() {
            if (index % 2 === 0) {
              (card as HTMLElement).classList.add('fly-in-left')
            } else {
              (card as HTMLElement).classList.add('fly-in-right')
            }
          }, index * 100); // Delay each card by 0.25s (250ms)
        });
      }
    }, 200)
  }

  public startParticles(): void {
    particlesJS('particles-js', {
      "particles": {
        "number": {
          "value": 8,
          "density": {
            "enable": true,
            "value_area": 800
          }
        },
        "color": {
          "value": "#ffffff"
        },
        "shape": {
          "type": "image",
          "stroke": {
            "width": 0,
            "color": "#000000"
          },
          "polygon": {
            "nb_sides": 5
          },
          "image": {
            "src": "assets/logo_grey.png",
          }
        },
        "opacity": {
          "value": 0.5,
          "random": false,
          "anim": {
            "enable": false,
            "speed": 1,
            "opacity_min": 0.1,
            "sync": false
          }
        },
        "size": {
          "value": 80,
        },
        "line_linked": {
          "enable": true,
          "distance": 300,
          "color": "#ffffff",
          "opacity": 0.4,
          "width": 2
        },
        "move": {
          "enable": true,
          "speed": 4,
          "direction": "none",
          "random": false,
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
            "enable": false,
            "mode": "repulse"
          },
          "onclick": {
            "enable": true,
            "mode": "push"
          },
          "resize": true
        },
        "modes": {
          "grab": {
            "distance": 800,
            "line_linked": {
              "opacity": 1
            }
          },
          "bubble": {
            "distance": 800,
            "size": 80,
            "duration": 2,
            "opacity": 8,
            "speed": 3
          },
          "repulse": {
            "distance": 400,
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
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  protected readonly GameState = GameState;
}