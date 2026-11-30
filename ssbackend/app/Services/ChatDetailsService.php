<?php

namespace App\Services;

use App\Contracts\IChatDetailsService;
use App\Contracts\IChatService;
use App\Contracts\IOfferService;

class ChatDetailsService implements IChatDetailsService
{
    public function __construct(
        private readonly IChatService $chatService,
        private readonly IOfferService $offerService
    ) {
    }

    public function getDetails(int $offerId)
    {
        $chat = $this->chatService->GetAll($offerId);
        $offer = $this->offerService->showOffer($offerId);

        return ['chat' => $chat, 'offer' => $offer];
    }


}
