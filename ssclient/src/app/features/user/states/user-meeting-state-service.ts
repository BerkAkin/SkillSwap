import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { IMeetingResponseModel } from '../models/IMeetingResponseModel';

@Injectable({
    providedIn: 'root'
})
export class UserMeetingStateService {
    selectedMeeting = signal<IMeetingResponseModel | null>(null);
}
