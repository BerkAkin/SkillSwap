<?php

namespace App\Http\Controllers;

use App\Contracts\IChatDetailsService;
use App\Http\Resources\ChatDetailResources\GetResource;

class ChatDetailController extends Controller
{
    public function __construct(private readonly IChatDetailsService $service)
    {
    }
    public function getDetails(int $offerId)
    {
        $data = $this->service->getDetails($offerId);
        return response()->json([
            'message' => "Details Fetched Successfully",
            'response' => new GetResource($data),
        ], 200);
    }
}
