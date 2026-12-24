import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { ModalComponent } from './features/general/components/modal-component/modal-component';
import { ReverbService } from './core/services/reverb-service';
import { ToastMessage } from './features/general/components/toast-message/toast-message';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, ModalComponent, ToastMessage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  constructor(private reverbService: ReverbService) { }

  ngOnInit(): void {
    this.reverbService.connectToReverb();
  }
}
