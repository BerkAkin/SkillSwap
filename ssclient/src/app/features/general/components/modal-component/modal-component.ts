import { Component } from '@angular/core';
import { ModalControlService } from '../../services/modal-control-service';
import { NgComponentOutlet } from '@angular/common';
import { ClickableComponent } from '../clickable-component/clickable-component';
import th from '@angular/common/locales/th';

@Component({
  selector: 'app-modal-component',
  imports: [NgComponentOutlet, ClickableComponent],
  templateUrl: './modal-component.html',
  styleUrl: './modal-component.css',
})
export class ModalComponent {
  constructor(public modalService: ModalControlService) { }

  onCloseModal() {
    this.modalService.closeModal();
  }
}
