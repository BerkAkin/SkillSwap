<?php

namespace App\Http\Resources\MeetingResource;

use Auth;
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
        $your_approval = "";
        $buddy_approval = "";

        if ($this->adverter_id === Auth::id()) {
            $your_approval = $this->adverter_approval;
            $buddy_approval = $this->offerer_approval;
        } else if ($this->offerer_id === Auth::id()) {
            $your_approval = $this->offerer_approval;
            $buddy_approval = $this->adverter_approval;
        }

        return [
            'id' => $this->id,
            'status' => $this->status,
            'date' => $this->date,
            'meeting_type' => $this->meetingType->name,
            'offerer' => $this->offerer->firstname . ' ' . $this->offerer->lastname,
            'adverter' => $this->adverter->firstname . ' ' . $this->adverter->lastname,
            'your_approval' => $your_approval,
            'buddy_approval' => $buddy_approval,
        ];
    }
}
