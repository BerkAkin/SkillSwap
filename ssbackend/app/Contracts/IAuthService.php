<?php

namespace App\Contracts;

use App\DTOs\AuthDTOs\LoginDTO;
use App\DTOs\AuthDTOs\RegisterDTO;
use App\Models\User;

interface IAuthService
{
    public function Login(LoginDTO $DTO): User;
    public function Register(RegisterDTO $DTO): User;
}
