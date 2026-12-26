import { Component, input, signal } from '@angular/core';
import { ClickableComponent } from '../clickable-component/clickable-component';

@Component({
  selector: 'app-confirmation-dialog',
  imports: [ClickableComponent],
  templateUrl: './confirmation-dialog.html',
  styleUrl: './confirmation-dialog.css',
})
export class ConfirmationDialog {
  description = input.required<string>();
  confirmFunction = input.required<() => any>();

  confirmAction() {
    this.confirmFunction()();
  }
}
