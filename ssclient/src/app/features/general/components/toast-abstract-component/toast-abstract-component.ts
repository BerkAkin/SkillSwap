import { inject } from '@angular/core';
import { ToastService } from '../../services/toast-service';

export abstract class ToastAbstractComponent {

  protected toastService = inject(ToastService);

  protected showSuccess(message: string) {
    this.toastService.addToast({
      id: Date.now(),
      message: message,
      type: 'success'
    });
  }
  protected showFail(message: string) {
    this.toastService.addToast({
      id: Date.now(),
      message: message,
      type: 'fail'
    });
  }
  protected showInfo(message: string) {
    this.toastService.addToast({
      id: Date.now(),
      message: message,
      type: 'info'
    });
  }
}
