import { Injectable } from '@angular/core';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReverbService {

    private echo!: Echo<'reverb'>;

    connect() {
        this.echo = new Echo({
            broadcaster: 'reverb',
            key: environment.reverb.key,
            wsHost: environment.reverb.host,
            wsPort: environment.reverb.port,
            wssPort: environment.reverb.port,
            forceTLS: environment.reverb.scheme === 'https',
            enabledTransports: ['ws', 'wss'],
            client: new Pusher(environment.reverb.key, {
                cluster: 'mt1',
                wsHost: environment.reverb.host,
                wsPort: environment.reverb.port,
                wssPort: environment.reverb.port,
                forceTLS: environment.reverb.scheme === 'https',
                enabledTransports: ['ws', 'wss'],
            })
        });
    }

    listenTestChannel() {
        this.echo.channel('test-channel')
            .listen('.test.message', (event: any) => {
                console.log("gelen mesaj: ", event.message)
            });
    }
}
