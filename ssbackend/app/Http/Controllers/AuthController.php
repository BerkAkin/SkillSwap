<?php

namespace App\Http\Controllers;

use Auth;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Contracts\IAuthService;
use App\Http\Requests\AuthRequests\LoginRequest;
use App\Http\Requests\AuthRequests\RegisterRequest;
use App\Http\Resources\AuthResources\RegisterResource;
use App\DTOs\AuthDTOs\LoginDTO;
use App\DTOs\AuthDTOs\RegisterDTO;

class AuthController extends Controller
{

    public function __construct(private readonly IAuthService $service)
    {
    }

    public function Register(RegisterRequest $request): JsonResponse
    {
        $dto = RegisterDTO::fromValidated($request->validated());
        $result = $this->service->Register($dto);
        return response()->json([
            'message' => 'Register successful',
            'data' => [
                'user' => new RegisterResource($result['user']),
                'token' => $result['token']
            ]
        ], 201);
    }

    public function Login(LoginRequest $request): JsonResponse
    {
        $dto = LoginDTO::fromArray($request->validated());
        $user = $this->service->Login($dto);

        Auth::login($user);
        $request->session()->regenerate();

        return response()->json([
            'message' => 'Login Successful',
        ], 200);
    }

    public function Logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerate();

        return response()->json([
            'message' => 'Logged Out!',
        ], 200);
    }

}
