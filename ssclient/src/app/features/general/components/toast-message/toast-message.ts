import { Component, input } from '@angular/core';
import { NgClass } from '@angular/common';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-toast-message',
  imports: [NgClass],
  templateUrl: './toast-message.html',
  styleUrl: './toast-message.css',
})
export class ToastMessage {

  constructor(public toastService: ToastService) { }

  getType = (type: 'success' | 'fail' | 'info') => ({
    'success': 'bg-emerald-400',
    'fail': 'bg-red-400',
    'info': 'bg-amber-400',
  }[type] ?? '')
}
