import { Component } from '@angular/core';
import { AuthService } from '../../../auth/services/auth-service';
import { ClickableComponent } from '../clickable-component/clickable-component';
import { ToastAbstractComponent } from '../toast-abstract-component/toast-abstract-component';

@Component({
  selector: 'app-profile-popup-component',
  imports: [ClickableComponent],
  templateUrl: './profile-popup-component.html',
  styleUrl: './profile-popup-component.css',
})
export class ProfilePopupComponent extends ToastAbstractComponent {
  constructor(public authService: AuthService) { super() }

  onLogout() {
    this.authService.logout().subscribe(
      {
        next: () => this.showSuccess("Logout Successful"),
        error: (err) => console.log(err)
      }
    );
  }
}
