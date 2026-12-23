import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IChatDetailResponseModel } from '../models/IChatDetailResponseModel';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { IChatMessageModel } from '../models/IChatMessageModel';
import { map } from 'rxjs';
import { UserChatStateService } from '../states/user-chat-state-service';
import { UserAdvertStateService } from '../states/user-advert-state-service';
import { UserOfferStateService } from '../states/user-offer-state-service';
import { ReverbService } from '../../../core/services/reverb-service';

@Injectable({ providedIn: 'root' })
export class UserChatService {

    constructor(
        private httpClient: HttpClient,
        public userChatStateService: UserChatStateService,
        public userAdvertStateService: UserAdvertStateService,
        public userOfferStateService: UserOfferStateService,
        private reverbService: ReverbService,
    ) { }

    getMessages(page: number = 1) {
        return this.httpClient.get<IChatDetailResponseModel>
            (`${API_ENDPOINTS.chat.chat}/${this.userOfferStateService.selectedOfferDetails()?.id}?page=${page}`)
            .pipe(
                map((rsp: IChatDetailResponseModel) => (
                    {
                        ...rsp,
                        response: {
                            ...rsp.response,
                            messages: this.reverseMessagesOrder(rsp.response.messages)
                        }
                    }
                ))
            )
            .subscribe({
                next: (rsp: IChatDetailResponseModel) => {
                    this.userChatStateService.chat.update((current) => (
                        {
                            ...rsp,
                            response: {
                                ...rsp.response,
                                messages: [
                                    ...rsp.response.messages, ...current?.response?.messages || []
                                ]
                            }
                        }));
                    this.reverbService.listenLiveChat(rsp.response.id).listen('.live-chat', (event: any) => {
                        this.addNewMessageToChatWindow(event)
                    })

                },
                error: (error: any) => {
                    console.error('Error fetching chat messages:', error);
                }
            });
    }

    sendMessage(message: string,) {
        return this.httpClient.
            post(`${API_ENDPOINTS.chat.chat}/${this.userChatStateService.chat()!.response.id}`, { message: message },
                {
                    headers: {
                        'X-Socket-ID': this.reverbService.socketId(),
                    }
                })
    }

    addNewMessageToChatWindow(message: IChatMessageModel) {
        this.userChatStateService.chat.update((current) => {
            if (!current?.response) return current;
            return {
                ...current,
                response: {
                    ...current?.response,
                    messages: [...current?.response.messages || [], message]
                }
            }
        });
    }

    clearChatWindow() {
        this.userChatStateService.chat.set(null);
    }

    private reverseMessagesOrder(messages: IChatMessageModel[]): IChatMessageModel[] {
        return messages.slice().reverse();
    }

}
