<?php

namespace App\Contracts;

interface IChatDetailsService
{
    public function getDetails(int $offerId);
}
