import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClickableComponent } from '../../../../general/components/clickable-component/clickable-component';
import { UserInfoService } from '../../../services/user-info-service';
import { SkillService } from '../../../../skills/services/skill-service';
import { UserSkillsService } from '../../../services/user-skills-service';
import { ToastAbstractComponent } from '../../../../general/components/toast-abstract-component/toast-abstract-component';

@Component({
  selector: 'app-user-skills',
  imports: [ClickableComponent, FormsModule],
  templateUrl: './user-skills.html',
  styleUrl: './user-skills.css',
})
export class UserSkills extends ToastAbstractComponent {
  constructor(public userInfoService: UserInfoService, public skillService: SkillService, public userSkillService: UserSkillsService) {
    super();
  }

  currentSkillSelectValue = '';
  currentWishlistSelectValue = '';

  onAdd(param: 'wish' | 'skill') {
    if (param === 'skill') {
      this.userSkillService.addSkill(this.currentSkillSelectValue, 'skills')
        .subscribe({
          next: resp => this.showSuccess("Skill Added Successfully"),
          error: err => this.showFail(err.error.message)
        });
    } else {
      this.userSkillService.addSkill(this.currentWishlistSelectValue, 'wishlist')
        .subscribe({
          next: resp => this.showSuccess("Wish Added Successfully"),
          error: err => this.showFail(err.error.message)
        });
    }
  }

  onRemove(param: 'wish' | 'skill', id: string) {
    if (param === 'skill') {
      this.userSkillService.removeSkill(id, 'skills')
        .subscribe({
          next: resp => this.showSuccess("Skill Removed Successfully"),
          error: err => this.showFail(err.error.message)
        });

    } else {
      this.userSkillService.removeSkill(id, 'wishlist')
        .subscribe({
          next: resp => this.showSuccess("Wish Removed Successfully"),
          error: err => this.showFail(err.error.message)
        });
    }
  }


}
