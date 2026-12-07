import { Component } from '@angular/core';
import { AuthService } from '../../../auth/services/auth-service';
import { ClickableComponent } from '../clickable-component/clickable-component';

@Component({
  selector: 'app-profile-popup-component',
  imports: [ClickableComponent],
  templateUrl: './profile-popup-component.html',
  styleUrl: './profile-popup-component.css',
})
export class ProfilePopupComponent {
  constructor(public authService: AuthService) { }

}
