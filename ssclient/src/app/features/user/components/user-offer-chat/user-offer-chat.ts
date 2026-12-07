import { Component, ElementRef, signal, ViewChild } from '@angular/core';
import { UserChatService } from '../../services/user-chat-service';
import { ChatBubble } from '../../../general/components/chat-bubble/chat-bubble';
import { FormsModule } from '@angular/forms';
import { ClickableComponent } from '../../../general/components/clickable-component/clickable-component';
import { IChatMessageModel } from '../../models/IChatMessageModel';
import { MeetingTypesService } from '../../../meetings/services/meeting-types-service';
import { UserMeetingsService } from '../../services/user-meetings-service';
import { UserChatStateService } from '../../states/user-chat-state-service';
import { UserOfferStateService } from '../../states/user-offer-state-service';

@Component({
  selector: 'app-user-offer-chat',
  imports: [ChatBubble, FormsModule, ClickableComponent],
  templateUrl: './user-offer-chat.html',
  styleUrl: './user-offer-chat.css',
})
export class UserOfferChat {

  constructor(
    public userChatService: UserChatService,
    public userChatStateService: UserChatStateService,
    public userOfferStateService: UserOfferStateService,
    public meetingTypesService: MeetingTypesService,
    private userMeetingService: UserMeetingsService
  ) { }

  messageContainerElement: ElementRef<HTMLDivElement> | undefined;
  userMessage: string = '';
  elementHeight: number = 0;

  scheduledMeetingDate: string | null = null;
  scheduledMeetingPlace: number | null = null;

  private isSendingMessage = false;


  @ViewChild('messageContainer')
  set messageContainer(element: ElementRef<HTMLDivElement> | undefined) {
    if (element) {
      this.messageContainerElement = element;

      if (this.isSendingMessage) {
        this.isSendingMessage = false;
        return;
      }
      requestAnimationFrame(() => {
        element.nativeElement.scrollTop = element.nativeElement.scrollHeight - this.elementHeight;
        this.elementHeight = element.nativeElement.scrollHeight;

      });
    }
  }

  onScroll() {
    if (!this.messageContainerElement) return;

    if (this.messageContainerElement.nativeElement.scrollTop === 0
      && this.userChatStateService.chat()!.response?.current_page < this.userChatStateService.chat()!.response?.last_page) {
      const nextPage = this.userChatStateService.chat()!.response?.current_page + 1;
      this.userChatStateService.chat()!.response.current_page = nextPage;
      this.userChatService.getMessages(nextPage);
    }
  }

  onSendMessage() {
    if (this.userMessage.trim() === "") return;

    const newMessage: IChatMessageModel = {
      user: "",
      isMe: true,
      message: this.userMessage,
      date: new Date().toString(),
    }

    this.userChatService.sendMessage(newMessage.message)
      .subscribe({
        next: (resp: any) => {
          this.isSendingMessage = true;
          this.userChatService.addNewMessageToChatWindow(newMessage);
          this.userMessage = "";

          requestAnimationFrame(() => {
            this.messageContainerElement?.nativeElement.scrollTo({ top: this.messageContainerElement?.nativeElement.scrollHeight })
          })

        },
        error: (error: any) => {
          console.log("Error while sending message: ", error);

        }
      })
  }

  onScheduleMeeting() {
    this.userMeetingService.scheduleMeeting(this.scheduledMeetingDate!, this.scheduledMeetingPlace!, this.userOfferStateService.selectedOfferDetails()!.id);
  }
}
