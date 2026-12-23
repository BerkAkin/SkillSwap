<?php

use App\Models\Chat;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel("live-chat-{chatId}", function ($user, $chatId) {

    $chat = Chat::find($chatId);

    if (!$chat) {
        return false;
    }

    return $user->id === $chat->offerer_user_id ||
        $user->id === $chat->adverter_user_id;
});