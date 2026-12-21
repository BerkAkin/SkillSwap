import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { ModalComponent } from './features/general/components/modal-component/modal-component';
import { ReverbService } from './core/services/reverb-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, ModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  constructor(private reverbService: ReverbService) { }

  ngOnInit(): void {
    this.reverbService.connect();
    this.reverbService.listenTestChannel();
  }
}
