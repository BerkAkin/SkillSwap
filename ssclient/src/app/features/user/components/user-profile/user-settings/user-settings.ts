import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserInfoService } from '../../../services/user-info-service';
import { SettingsService } from '../../../../settings/services/settings-service';
import { API_ENDPOINTS } from '../../../../../core/constants/api-endpoints';
import { ToastAbstractComponent } from '../../../../general/components/toast-abstract-component/toast-abstract-component';

@Component({
  selector: 'app-user-settings',
  imports: [],
  templateUrl: './user-settings.html',
  styleUrl: './user-settings.css',
})
export class UserSettings extends ToastAbstractComponent {
  constructor(private httpClient: HttpClient, public userInfoService: UserInfoService, public settingService: SettingsService) {
    super()
  }

  updateSetting = (id: number) => {
    this.httpClient.put(API_ENDPOINTS.me.setting + `/${id}`, null)
      .subscribe({
        next: response => this.showSuccess("Option updated successfully"),
        error: err => this.showFail(err.error.message)
      })
  }
}
