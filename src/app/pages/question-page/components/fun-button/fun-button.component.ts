import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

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

    @Output()
    public pressed: EventEmitter<void> = new EventEmitter();

    public onPressed() {
        this.isPressed = true;
        this.pressed.emit();
    }

}
