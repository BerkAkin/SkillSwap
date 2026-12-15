<?php

namespace App\Http\Resources\AdvertResource;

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
            'from' => $this->firstItem(),
            'to' => $this->lastItem(),
            'total' => $this->total(),
            'current_page' => $this->currentPage(),
            'last_page' => $this->lastPage(),
            'data' => $this->map(function ($advert) {
                return [
                    'id' => $advert->id,
                    'status' => $advert->status,
                    'created_at' => $advert->created_at,
                    'user' => [
                        'id' => $advert->user_id,
                        'name' => $advert->user?->firstname,
                    ],
                    'skill' => [
                        'id' => $advert->skill_id,
                        'name' => $advert->skill?->name,
                        'description' => $advert->skill?->description,
                    ],
                ];
            }),
        ];
    }
}
