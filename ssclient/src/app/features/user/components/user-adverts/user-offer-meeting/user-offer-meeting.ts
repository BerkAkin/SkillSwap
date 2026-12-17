import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClickableComponent } from '../../../../general/components/clickable-component/clickable-component';
import { UserMeetingsService } from '../../../services/user-meetings-service';
import { UserOfferStateService } from '../../../states/user-offer-state-service';
import { MeetingTypesService } from '../../../../meetings/services/meeting-types-service';
import { UserMeetingStateService } from '../../../states/user-meeting-state-service';

@Component({
  selector: 'app-user-offer-meeting',
  imports: [FormsModule, ClickableComponent],
  templateUrl: './user-offer-meeting.html',
  styleUrl: './user-offer-meeting.css',
})
export class UserOfferMeeting {
  constructor(
    public userMeetingService: UserMeetingsService,
    public userOfferStateService: UserOfferStateService,
    public meetingTypesService: MeetingTypesService,
    public userMeetingStateService: UserMeetingStateService,
  ) { }

  scheduledMeetingDate: string | null = null;
  scheduledMeetingPlace: number | null = null;

  onScheduleMeeting() {
    this.userMeetingService.scheduleMeeting(this.scheduledMeetingDate!, this.scheduledMeetingPlace!)
      .subscribe({
        next: resp => console.log(resp),
        error: err => console.log(err)
      })
  }

  onDecideMeetingResult(decision: 'rejected' | 'accepted',) {
    this.userMeetingService.decideMeetingResult(decision)
      .subscribe({
        next: resp => console.log(resp),
        error: err => { console.log(err); console.log(decision) }
      });
  }
}
