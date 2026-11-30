<?php

namespace App\Http\Resources\ChatDetailResources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class GetResource extends JsonResource
{
    public function toArray(Request $request): array
    {

        $chat = $this['chat']['chat'];
        $messages = $this['chat']['messages'];
        $offer = $this['offer'];

        return [
            'advert' => [
                'id' => $chat->advert_id,
            ],
            'offer' => [
                'id' => $offer->id,
                'status' => $offer->status,
                'user' => [
                    'id' => $offer->user->id,
                    'name' => $offer->user->firstname . ' ' . $offer->user->lastname,
                ],
                'skill' => [
                    'id' => $offer->skill->id,
                    'name' => $offer->skill->name,
                ]
            ],
            'chat' => [
                'id' => $chat->id,
                'current_page' => $messages->currentPage(),
                'last_page' => $messages->lastPage(),
                'total' => $messages->total(),
                'messages' => $messages->map(function ($item) {
                    return [
                        'isMe' => $item->user_id === auth()->id(),
                        'user' => $item->user->firstname . ' ' . $item->user->lastname,
                        'message' => $item->message,
                        'date' => $item->created_at,
                    ];
                }),
            ],
        ];
    }
}
