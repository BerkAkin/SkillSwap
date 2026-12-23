import { Injectable } from '@angular/core';
import Echo from 'laravel-echo';
import { environment } from '../../../environments/environment';
import Pusher from 'pusher-js';

@Injectable({ providedIn: 'root' })
export class ReverbService {

    private echo!: Echo<'reverb'>;


    private client() {
        console.log("client oluşturuluyor");
        return new Pusher(environment.reverb.key, {
            cluster: 'mt1',
            enabledTransports: ['ws', 'wss'],
            forceTLS: environment.reverb.scheme === 'https',
            wsHost: environment.reverb.host,
            wsPort: environment.reverb.port,
            wssPort: environment.reverb.port,
            channelAuthorization: {
                endpoint: `http://localhost:8000/broadcasting/auth`,
                transport: 'ajax',
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('ss-access-token')}`
                }
            }
        });
    }

    public connectToReverb() {
        console.log('reverbe bağlanıyor...')
        this.echo = new Echo({
            broadcaster: 'reverb',
            key: environment.reverb.key,
            enabledTransports: ['ws', 'wss'],
            forceTLS: environment.reverb.scheme === 'https',
            wsHost: environment.reverb.host,
            wsPort: environment.reverb.port,
            wssPort: environment.reverb.port,
            client: this.client(),
        });
        console.log('reverbe bağlandı...')

    }

    socketId(): string {
        return this.echo.socketId()!;
    }

    public listenLiveChat(chatId: number) {
        return this.echo.private(`live-chat-${chatId}`)
            .subscribed(() => {
                console.log('CHAT CHANNEL ABONE OLUNDU:', chatId);
            })
            .error((error: any) => {
                console.error('CHAT CHANNEL ABONELİK HATASI:', error);
            });
    }


}
