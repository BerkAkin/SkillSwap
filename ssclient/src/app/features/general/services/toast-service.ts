import { Injectable, signal } from '@angular/core';
import { IToastMessage } from '../models/IToastMessage';

@Injectable({ providedIn: 'root' })

export class ToastService {

    toasts = signal<IToastMessage[]>([]);

    removeToast(messageId: number) {
        this.toasts.update(prev => [
            ...prev.filter((item: IToastMessage) => item.id !== messageId)
        ]);
    }

    addToast(toast: IToastMessage) {
        this.toasts.update(current => [...current, toast]);
        setTimeout(() => {
            this.removeToast(toast.id);
        }, 3500);
    }
}
