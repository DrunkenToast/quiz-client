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

@Component({
    selector: 'app-image-blur',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="image-container">
            <img [src]="imageUrl" [class.blurred]="isBlurred" [style.filter]="'blur(' + blurAmount + 'px)'" (click)="showBlur()">
        </div>
    `,
    styleUrls: ['./blur-image.component.scss']
})
export class ImageBlurComponent implements OnInit {
    @Input() imageUrl: string | undefined;
    @Input() blurAmount: number = 10
    public isBlurred: boolean = true;
    showBlur() {
        this.isBlurred = !this.isBlurred;
    }
    constructor() {}

    ngOnInit(): void {
    }
}