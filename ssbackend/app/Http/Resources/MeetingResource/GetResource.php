<?php

namespace App\Http\Resources\MeetingResource;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class GetResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'status' => $this->status,
            'date' => $this->date,
            'meeting_type' => $this->meetingType->name,
            'offerer' => $this->offerer->firstname . ' ' . $this->offerer->lastname,
            'adverter' => $this->adverter->firstname . ' ' . $this->adverter->lastname,
            'adverter_approval' => $this->adverter_approval,
            'offerer_approval' => $this->offerer_approval,
        ];
    }
}
