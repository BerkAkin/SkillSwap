<?php

namespace App\Contracts;

use App\DTOs\OfferDTOs\DecideDTO;
use App\DTOs\OfferDTOs\StoreDTO;
use App\Enums\StatusTypes;
use App\Models\Offer;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface IOfferService
{
    public function getAllOffers(): LengthAwarePaginator;
    public function showOffer(int $id): Offer;
    public function makeOffer(StoreDTO $DTO): Offer;
    public function cancelOffer(int $id): Offer;
    public function myOffers(): LengthAwarePaginator;
    public function decideOffer(DecideDTO $dto): Offer;
}
