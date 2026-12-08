<?php

namespace App\DTOs\MeetingDTOs;

use App\Enums\StatusTypes;
use Illuminate\Support\Facades\Date;

final readonly class StoreDTO
{

    public function __construct(
        public string $meetingId,
        public string $date,
        public string $advertId,
        public string $offerId,
        public StatusTypes $status,
        public StatusTypes $offerer_approval,
        public StatusTypes $adverter_approval,

    ) {
    }

    public static function fromArray(array $data): self
    {
        return new self(
            meetingId: $data['meetingId'],
            date: $data['date'],
            advertId: $data['advertId'],
            offerId: $data['offerId'],
            status: StatusTypes::Pending,
            offerer_approval: StatusTypes::Pending,
            adverter_approval: StatusTypes::Pending,
        );
    }
}
