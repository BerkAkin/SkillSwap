import { Component } from '@angular/core';
import { ClickableComponent } from '../../../general/components/clickable-component/clickable-component';
import { FormsModule } from '@angular/forms';
import { AdvertsService } from '../../services/adverts-service';
import { UserInfoService } from '../../../user/services/user-info-service';
import { ToastAbstractComponent } from '../../../general/components/toast-abstract-component/toast-abstract-component';

@Component({
  selector: 'app-advert-creator',
  imports: [ClickableComponent, FormsModule],
  templateUrl: './advert-creator.html',
  styleUrl: './advert-creator.css',
})
export class AdvertCreator extends ToastAbstractComponent {

  constructor(public userSkills: UserInfoService, private advertService: AdvertsService) {
    super();
  }

  public selectedSkillId: string = "";

  onCreate() {
    if (!this.selectedSkillId.length) {
      this.showFail("No skill selection");
      return;
    }
    this.advertService.createAdvert(this.selectedSkillId).subscribe({
      next: resp => this.showSuccess(resp.message),
      error: err => this.showFail(err.error.message)
    })
  }

}
