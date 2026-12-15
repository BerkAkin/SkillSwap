<?php

namespace App\Helpers;

class CacheKeyGeneratorHelper
{

    public static function generateCacheKey(string $prefix, array $params)
    {
        if ($params['category_filter'] === '') {
            unset($params['category_filter']);
        }

        return $prefix . ":" . http_build_query($params);
    }

    public static function getListParams(): array
    {
        $category_filter = intval(request()->query('category_filter', ''));
        $page = intval(request()->query('page', 1));
        $order = request()->query('order', 'desc');

        return [
            'category_filter' => $category_filter,
            'page' => $page,
            'order' => $order,
        ];
    }
}
