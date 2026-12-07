import { Injectable, signal } from '@angular/core';
import { IChatDetailResponseModel } from '../models/IChatDetailResponseModel';

@Injectable({
    providedIn: 'root'
})
export class UserChatStateService {
    chat = signal<IChatDetailResponseModel | null>(null);
}
