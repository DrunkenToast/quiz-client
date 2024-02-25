import { CommonModule } from '@angular/common';
import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-fun-button',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './fun-button.component.scss',
  template: `
    <div class="button" (click)="onPressed()" [ngClass]="{pressed: isPressed}"></div>
  `,

})
export class FunButtonComponent {

    public isPressed = false;

    @Input()
    public canClick: boolean = true;
    @Output()
    public pressed: EventEmitter<void> = new EventEmitter();

    public onPressed() {
        if (this.canClick && !this.isPressed) {
            this.isPressed = true;
            this.pressed.emit();
        }
    }

}
