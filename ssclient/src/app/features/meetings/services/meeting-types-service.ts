import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { IMeetingTypeModel } from '../models/IMeetingTypeModel';
import { IMeetingTypesResponseModel } from '../models/IMeetingTypesResponseModel';

@Injectable({
    providedIn: 'root'
})

export class MeetingTypesService {

    constructor(private httpClient: HttpClient) { }

    meetingTypes = signal<IMeetingTypeModel[] | null>(null);

    loadMeetingTypes() {
        if (this.meetingTypes() !== null) {
            return;
        }
        this.httpClient.get<IMeetingTypesResponseModel>(API_ENDPOINTS.meetings.getMeetingTypes)
            .subscribe({
                next: (response) => { this.meetingTypes.set(response.data); },
                error: (error) => { console.error('Error loading meeting types:', error); }
            });
    }
}
