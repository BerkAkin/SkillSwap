<?php

namespace App\DTOs\MeetingDTOs;

use App\Enums\StatusTypes;

final readonly class UpdateDTO
{

    public function __construct(
        public string $decision,
        public int $id,
    ) {
    }

    public static function fromArray(array $data, int $id): self
    {
        return new self(
            decision: $data['decision'],
            id: $id
        );
    }
}
