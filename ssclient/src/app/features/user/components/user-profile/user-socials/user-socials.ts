import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ClickableComponent } from '../../../../general/components/clickable-component/clickable-component';
import { UserInfoService } from '../../../services/user-info-service';
import { IUserDataResponseModel } from '../../../models/IUserDataResponseModel';
import { API_ENDPOINTS } from '../../../../../core/constants/api-endpoints';
import { ToastAbstractComponent } from '../../../../general/components/toast-abstract-component/toast-abstract-component';

@Component({
  selector: 'app-user-socials',
  imports: [ClickableComponent, FormsModule],
  templateUrl: './user-socials.html',
  styleUrl: './user-socials.css',
})
export class UserSocials extends ToastAbstractComponent {
  constructor(public userInfoService: UserInfoService, private httpClient: HttpClient) {
    super();
  }

  selectedSocial = signal<string | null>(null);
  selectedSocialInput = signal<string | null>(null);

  setSelectedSocial(id: string, text: string) {
    if (this.selectedSocial() === id) {
      console.log()
      this.selectedSocial.set(null);
      this.selectedSocialInput.set(null);
    } else {
      this.selectedSocial.set(id);
      this.selectedSocialInput.set(text)
    }
  }

  updateSocial() {
    this.httpClient.put<IUserDataResponseModel>(`${API_ENDPOINTS.me.social}/${this.selectedSocial()}`, { url: this.selectedSocialInput() })
      .subscribe({
        next: response => this.showSuccess(response.message),
        error: err => this.showFail(err.error.message)
      })
  }
}
