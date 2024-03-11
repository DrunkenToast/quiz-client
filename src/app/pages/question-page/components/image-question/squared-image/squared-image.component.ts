import {
    AfterViewChecked,
    Component,
    ElementRef,
    Input,
    OnChanges,
    OnInit,
    SimpleChanges,
    ViewChild
} from '@angular/core';
import {CommonModule} from "@angular/common";
import { interval } from 'rxjs';
import { takeWhile } from 'rxjs/operators';
@Component({
    selector: 'app-image-squares',
    standalone: true,
    imports: [CommonModule],
    styleUrls: ['./squared-image.component.scss'],
    template: `
        <div class="image-container">
            <img #imageElement [ngClass]="{hidden: !showImage}" [src]="imageUrl"
                 alt="Image with disappearing squares" (load)="initImage()" (click)="toggleSquares()">
            <ng-container *ngIf="showSquares">
                <div *ngFor="let square of squares" class="square" [style.width.px]="squareWidth"
                     [style.height.px]="squareHeight" [style.top.px]="square.heightIndex * squareHeight"
                     [style.left.px]="square.widthIndex * squareWidth"></div>
            </ng-container>
            <div class="square" [style.width.px]="squareWidth * numberOfSquares"
                 [style.height.px]="numberOfSquares" [style.top.px]="numberOfSquares * squareHeight"
                 [style.left.px]="0"></div>
            <div class="square" [style.width.px]="numberOfSquares"
                 [style.height.px]="numberOfSquares * squareHeight" [style.top.px]="0"
                 [style.left.px]="numberOfSquares * squareWidth"></div>
        </div>`
})
export class ImageSquaresComponent implements OnInit, OnChanges {
    @Input()
    public imageUrl: string | undefined;
    @Input()
    public numberOfSquares: number = 12;
    @Input()
    public stopAnimation: boolean = false;
    public showSquares = true;


    @ViewChild('imageElement') imageElement: ElementRef | undefined;

    public showImage = false;
    public squares: {heightIndex: number, widthIndex: number }[] = [];
    public squareWidth: number = 5;
    public squareHeight: number = 5;
    public pauseAnimation = false;

    constructor() {}

    public toggleSquares(): void {
        this.showSquares = !this.showSquares;
    }
    ngOnInit(): void {
        console.log('on init blocks')
        this.initializeSquares();
    }

    initImage(): void {
        this.squareWidth = Math.floor(this.imageElement?.nativeElement.width / this.numberOfSquares); // Calculate square size based on image width
        this.squareHeight = Math.floor(this.imageElement?.nativeElement.height / this.numberOfSquares); // Calculate square size based on image width
        setTimeout(() => {
            this.showImage = true;
        }, 1000)
        setTimeout(() => {
                this.removeTile();
        }, 2000)
    }
    public removeTile(): void {
        const interval$ = interval(250); // Emit a value every 250ms
        interval$
            .pipe(
                takeWhile(() => this.squares.length > 0 && !this.stopAnimation) // Continue until squares exist and animation is not stopped
            )
            .subscribe(() => {
                this.squares.pop(); // Remove a square
            });
    }


    private initializeSquares(): void {
        for (let i = 0; i < this.numberOfSquares; i++) {
            for (let j = 0; j < this.numberOfSquares; j++) {
                this.squares.push({
                    heightIndex: i,
                    widthIndex: j
                });
            }
        }
        this.squares = this.shuffleArray(this.squares)
    }
    private shuffleArray(array: any[]): any[] {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    ngOnChanges(changes: SimpleChanges): void {
        console.log('on changes blocks')

        if (changes && changes['stopAnimation'] !== undefined) {
            if (changes['stopAnimation'].currentValue === false && changes['stopAnimation'].currentValue !== changes['stopAnimation'].previousValue) {
                setTimeout(() => {
                    this.removeTile();
                }, 200)
            }
        }
    }

}