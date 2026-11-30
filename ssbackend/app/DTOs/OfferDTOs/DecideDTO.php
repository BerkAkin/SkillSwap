<?php

namespace App\DTOs\OfferDTOs;

final readonly class DecideDTO
{
    public function __construct(
        public string $offerId,
        public string $decision,
    ) {
    }

    public static function fromArray(int $offerId, array $data): self
    {
        return new self(
            offerId: $offerId,
            decision: $data['decision'],
        );
    }
}
