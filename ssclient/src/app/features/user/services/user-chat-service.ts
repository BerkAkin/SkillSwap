import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { IChatDetailResponseModel } from '../models/IChatDetailResponseModel';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { IChatMessageModel } from '../models/IChatMessageModel';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserChatService {

    constructor(private httpClient: HttpClient) { }

    offerId = signal<number | null>(null);
    chat_id = signal<number>(-1);
    offer_skill = signal<{ id: number, name: string } | null>(null);
    offerer_user = signal<{ id: number, name: string } | null>(null);
    offer_status = signal<string>("");
    current_page = signal<number>(1);
    total_records = signal<number>(0);
    last_page = signal<number>(1);
    chatMessages = signal<IChatMessageModel[] | null>(null);

    getMessages(offerId: number, page: number = 1) {
        this.offerId.set(offerId);
        return this.httpClient.get<IChatDetailResponseModel>(`${API_ENDPOINTS.offers.getDetails}/${this.offerId()}?page=${page}`)
            .pipe(
                map((rsp: IChatDetailResponseModel) => (
                    {
                        ...rsp,
                        response: {
                            ...rsp.response,
                            chat: {
                                ...rsp.response.chat,
                                messages: this.reverseMessagesOrder(rsp.response.chat.messages)
                            }
                        }
                    }
                ))
            )
            .subscribe({
                next: (rsp: IChatDetailResponseModel) => {
                    this.chatMessages.update((current) => [...rsp.response.chat.messages, ...current || []]);
                    this.current_page.set(rsp.response.chat.current_page);
                    this.total_records.set(rsp.response.chat.total);
                    this.last_page.set(rsp.response.chat.last_page);

                    this.chat_id.set(rsp.response.chat.id);
                    this.offer_status.set(rsp.response.offer.status);
                    this.offerer_user.set(rsp.response.offer.user);
                    this.offer_skill.set(rsp.response.offer.skill);
                },
                error: (error: any) => {
                    console.error('Error fetching chat messages:', error);
                }
            });
    }

    sendMessage(message: string,) {
        return this.httpClient.post(`${API_ENDPOINTS.chat.sendMessage}/${this.chat_id()}`, { message: message })
    }

    addNewMessageToChatWindow(message: IChatMessageModel) {
        this.chatMessages.update((current) => [...current || [], message]);
    }

    clearChatWindow() {
        this.chatMessages.set(null);
        this.current_page.set(1);
        this.total_records.set(0);
        this.last_page.set(1);
    }

    private reverseMessagesOrder(messages: IChatMessageModel[]): IChatMessageModel[] {
        return messages.slice().reverse();
    }

}
