<?php

namespace App\Services;

use App\Enums\StatusTypes;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use App\Contracts\IAdvertService;
use App\Models\Skill;
use App\Models\Advert;
use App\DTOs\AdvertDTOs\StoreDTO;
use App\Http\Resources\AdvertResource\GetResource;
use App\Helpers\CacheKeyGeneratorHelper;

class AdvertService implements IAdvertService
{
    protected string $model = Advert::class;

    public function GetAll(): array
    {

        $params = CacheKeyGeneratorHelper::getListParams();
        $cacheKey = CacheKeyGeneratorHelper::generateCacheKey('adverts', $params);


        $adverts = $this->model::with(['user:id,firstname', 'skill:id,name,description',])
            ->where('status', StatusTypes::Open);

        if ($params['category_filter']) {
            $adverts = $adverts->whereHas('skill', function ($query) use ($params) {
                $query->where('id', $params['category_filter']);
            });
        }

        $adverts = $adverts->orderBy('created_at', $params['order'])
            ->select(['id', 'user_id', 'skill_id', 'status', 'created_at',])
            ->paginate(12);

        return (new GetResource($adverts))->resolve();
        /*         return Cache::tags(['adverts'])->remember($cacheKey, 300, function () use ($params) {
                }); */
    }

    public function Find(int $id)
    {
        $cacheKey = "advert:{$id}";
        $cached = Cache::get($cacheKey);
        if ($cached) {
            if (isset($cached['not_found'])) {
                return null;
            }
            return $cached;
        }

        $lock = Cache::lock("advert:lock:$id", 10);

        try {
            $lock->block(5);
            $cached = Cache::get($cacheKey);
            if (!$cached) {
                $cached = $this->model::
                    select('id', 'user_id', 'skill_id', 'status', 'created_at')
                    ->with([
                        'user:id,firstname',
                        'skill:id,name,description',
                        'meeting:id,adverter_approval,offerer_approval,status',
                    ])
                    ->Find($id);

                if ($cached === null) {
                    Cache::put($cacheKey, ['not_found' => true], 60);
                } else {
                    Cache::put($cacheKey, (new GetResource($cached))->resolve(), 300);
                }
            }
            if (isset($cached['not_found'])) {
                return null;
            }
            return (new GetResource($cached))->resolve();

        } finally {
            $lock->release();
        }


    }

    public function Create(StoreDTO $dto): ?Advert
    {
        $userId = Auth::id();

        if (!Skill::whereKey($dto->skillId)->exists()) {
            throw new \Exception('Skill does not exist.');
        }

        $hasExistingAdvert = Advert::where('user_id', $userId)
            ->where('skill_id', $dto->skillId)
            ->exists();

        if ($hasExistingAdvert) {
            throw new \Exception('You already have an advert for this skill.');
        }

        $openAdvertCount = Advert::where('user_id', $userId)
            ->where('status', StatusTypes::Open)
            ->count();

        if ($openAdvertCount >= 2) {
            throw new \Exception('You can have a maximum of 2 active adverts.');
        }

        return Advert::create([
            'user_id' => $userId,
            'skill_id' => $dto->skillId,
            'status' => $dto->status,
        ]);
    }

    public function Destroy(int $id)
    {
        $this->model::
            where('id', $id)
            ->where('user_id', Auth::id())->delete();
        Cache::forget("advert:{$id}");
        Cache::tags(['adverts'])->flush();
    }

    public function myAdverts(): LengthAwarePaginator
    {
        return $this->model::
            with(['user:id,firstname', 'skill:id,name,description',])
            ->where('user_id', Auth::id())
            ->paginate(3);
    }

    public function myAdvertDetails(int $id)
    {
        return $this->model::where('user_id', Auth::id())->where('id', $id)->firstOrFail();
    }
}