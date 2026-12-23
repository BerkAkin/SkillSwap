<?php

namespace App\Events;

use Auth;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ChatMessageSendEvent implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(public string $message, public int $chatId)
    {
    }

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("live-chat-{$this->chatId}"),
        ];
    }

    public function broadcastAs()
    {
        return 'live-chat';
    }

    public function broadcastWith()
    {
        return [
            'isMe' => false,
            'message' => $this->message,
            'user' => '',
            'date' => ''
        ];
    }
}
