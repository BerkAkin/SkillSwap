<?php

namespace App\Services;

use App\Contracts\IOfferService;
use App\DTOs\OfferDTOs\DecideDTO;
use App\DTOs\OfferDTOs\StoreDTO;
use App\Enums\StatusTypes;
use App\Models\Chat;
use App\Models\Offer;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class OfferService implements IOfferService
{
    public function __construct()
    {
    }

    public function getAllOffers(): LengthAwarePaginator
    {
        return Offer::
            where('advert_id', request()->query('advertId', 1))
            ->whereHas('advert', function ($query) {
                return $query->where('user_id', Auth::id());
            })
            ->with(['user:id,firstname', 'skill:id,name,description'])
            ->paginate(1);
    }


    public function showOffer(int $id): Offer
    {
        $loggedInUser = Auth::id();
        return Offer::whereHas('advert', function ($query) use ($loggedInUser) {
            $query->where('user_id', $loggedInUser);
        })->with(['advert:id', 'user:id,firstname,lastname', 'skill:id,name,description'])->findOrFail($id);
    }

    public function makeOffer(StoreDTO $DTO): Offer
    {
        $exists = Offer::where('user_id', Auth::id())->where('advert_id', $DTO->advertId)->exists();

        if (!$exists) {
            $offer = Offer::create([
                'user_id' => Auth::id(),
                'status' => StatusTypes::Pending,
                'advert_id' => $DTO->advertId,
                'skill_id' => $DTO->skillId,
            ]);
            return $offer;
        }
        throw new \Exception('You already have an offer for this advert');
    }


    public function cancelOffer(int $id): Offer
    {
        $offer = Offer::where('user_id', Auth::id())->findOrFail($id);
        $offer->delete();
    }


    public function decideOffer(DecideDTO $dto): Offer
    {
        $loggedInUser = Auth::id();

        return DB::transaction(function () use ($dto, $loggedInUser) {

            $offer = Offer::whereHas('advert', function ($query) use ($loggedInUser) {
                $query->where('user_id', $loggedInUser);
            })->lockForUpdate()->findOrFail($dto->offerId);

            if ($offer->status !== StatusTypes::Pending) {
                throw new \Exception('Offer status is not pending and decided');
            }

            $offer->update([
                'status' => $dto->decision,
            ]);

            if ($dto->decision === StatusTypes::Accepted->value) {
                Chat::create([
                    'offer_id' => $offer->id,
                    'advert_id' => $offer->advert_id,
                    'adverter_user_id' => $loggedInUser,
                    'offerer_user_id' => $offer->user_id,
                    'status' => StatusTypes::Accepted,
                ]);
            }
            return $offer;
        });
    }

    public function myOffers(): LengthAwarePaginator
    {
        $offers = Offer::where('user_id', Auth::id())
            ->with(['skill:id,name', 'user:id,firstname,lastname', 'advert:id,user_id'])
            ->paginate(1);
        return $offers;
    }
}
