import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class WebsocketService {
    public socket: WebSocket | undefined;
    public name: string | undefined;
    public connectionSubject: Subject<void> = new Subject<void>();
    constructor() {}

    connect(): Observable<void> {
        if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
            // Yes, this is how I manage local vs PRD :))
            this.socket = new WebSocket('ws://127.0.0.1:5555');
            // this.socket = new WebSocket('ws://52.16.104.219:5555');
            this.socket.addEventListener('close', () => {
                this.socket?.close();
            });
            this.socket.addEventListener('open', () => {
                console.log('Connection opened');
                this.connectionSubject.next(); // Trigger emission of value when connection is established
            });
        } else {
            setTimeout(() => {
                this.connectionSubject.next(); // Trigger emission of value when connection is established
            }, 200);
        }
        return this.connectionSubject.asObservable(); // Return observable to track connection
    }
    setName = (name: string) => {
        this.name = name;
    };
    getPlayers() {
        const payload = JSON.stringify({
            type: 'playerList',
        });

        this.send(payload);
    }
    getGameState() {
        const payload = JSON.stringify({
            type: 'gameState',
        });

        this.send(payload);
    }
    getCurrentQuestion() {
        const payload = JSON.stringify({
            type: 'currentQuestion',
        });

        this.send(payload);
    }
    register(name: string, profilePictureId: string) {
        localStorage.setItem('user_name', name); // Store the user's name in localStorage
        const registrationMessage = JSON.stringify({
            type: 'register',
            name: name,
            profilePictureId: profilePictureId,
        });

        this.send(registrationMessage);
    }
    registerCheater() {
        const registrationMessage = JSON.stringify({
            type: 'registerCheater',
        });

        this.send(registrationMessage);
    }
    getOverviewAdditionLink() {
        const registrationMessage = JSON.stringify({
            type: 'overviewAddition',
        });

        this.send(registrationMessage);
    }
    alterPlayerScore(name: string, score: number) {
        const alterPlayerScoreMessage = JSON.stringify({
            type: 'alterPlayerScore',
            name: name,
            score: score,
        });

        this.send(alterPlayerScoreMessage);
    }
    createRoom(code?: string) {
        const createRoomMessage = JSON.stringify({
            type: 'createRoom',
            code: code === '' ? undefined : code,
        });

        this.send(createRoomMessage);
    }
    joinRoom(code: string) {
        localStorage.setItem('room_code', code); // Store the user's name in localStorage

        const joinRoomMessage = JSON.stringify({
            type: 'joinRoom',
            code: code,
        });

        this.send(joinRoomMessage);
    }
    startGame() {
        const payload = JSON.stringify({
            type: 'startGame',
        });

        this.send(payload);
    }
    nextQuestion() {
        const payload = JSON.stringify({
            type: 'nextQuestion',
        });

        this.send(payload);
    }
    answerQuestion(answer: any) {
        const payload = JSON.stringify({
            type: 'answerQuestion',
            name: this.name,
            answer: JSON.stringify(answer),
        });

        this.send(payload);
    }
    guesse() {
        const payload = JSON.stringify({
            type: 'guesse',
            name: this.name,
        });

        this.send(payload);
    }
    goToOverview() {
        const payload = JSON.stringify({
            type: 'goToOverview',
        });

        this.send(payload);
    }
    guesseIsCorrect(isCorrect: boolean) {
        const payload = JSON.stringify({
            type: 'submitGuesse',
            isCorrect: isCorrect,
        });

        this.send(payload);
    }

    send(message: string): void {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(message);
        } else {
            console.warn('WebSocket is not open. Unable to send message.');
        }
    }

    onMessage(): Observable<MessageEvent> {
        return new Observable((observer) => {
            this.socket?.addEventListener('message', (event) => {
                observer.next(event);
            });
        });
    }
}
