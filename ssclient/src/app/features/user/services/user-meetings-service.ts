import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserAdvertStateService } from '../states/user-advert-state-service';
import { UserOfferStateService } from '../states/user-offer-state-service';
import { UserMeetingStateService } from '../states/user-meeting-state-service';
import { IMeetingResponseModel } from '../models/IMeetingResponseModel';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';

@Injectable({
    providedIn: 'root'
})
export class UserMeetingsService {
    constructor(
        private httpClient: HttpClient,
        public userAdvertStateService: UserAdvertStateService,
        public userOfferStateService: UserOfferStateService,
        public userMeetingStateService: UserMeetingStateService,
    ) { }

    scheduleMeeting(date: string, place: number) {
        const meeting = {
            date: date,
            meetingId: place,
            advertId: this.userAdvertStateService.selectedAdvertDetails()!.id,
            offerId: this.userOfferStateService.selectedOfferDetails()?.id,
        }
        return this.httpClient.post<{ message: string }>(API_ENDPOINTS.meetings.meeting, meeting)
    }

    getMeetingDetails() {
        return this.httpClient.get<IMeetingResponseModel>
            (`${API_ENDPOINTS.meetings.meeting}/${this.userOfferStateService.selectedOfferDetails()?.id}`)
            .subscribe({
                next: resp => { this.userMeetingStateService.selectedMeeting.set(resp); console.log(resp, "meetinggs") },
                error: error => console.log(error),
            });
    }

    decideMeetingResult(decision: 'rejected' | 'accepted') {
        return this.httpClient.put<{ message: string }>
            (`${API_ENDPOINTS.meetings.meeting}/${this.userMeetingStateService.selectedMeeting()?.data.id}`, { decision: decision })
    }
}
