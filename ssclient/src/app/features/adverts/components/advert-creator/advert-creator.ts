import { Component } from '@angular/core';
import { ClickableComponent } from '../../../general/components/clickable-component/clickable-component';
import { FormsModule } from '@angular/forms';
import { AdvertsService } from '../../services/adverts-service';
import { UserInfoService } from '../../../user/services/user-info-service';

@Component({
  selector: 'app-advert-creator',
  imports: [ClickableComponent, FormsModule],
  templateUrl: './advert-creator.html',
  styleUrl: './advert-creator.css',
})
export class AdvertCreator {

  constructor(public userSkills: UserInfoService, private advertService: AdvertsService) { }

  public selectedSkillId: string = "";

  onCreate() {
    if (!this.selectedSkillId.length) {
      alert("Boş veri var");
      return;
    }
    this.advertService.createAdvert(this.selectedSkillId).subscribe({
      next: resp => console.log(resp),
      error: err => console.log(err)
    })
  }

}
