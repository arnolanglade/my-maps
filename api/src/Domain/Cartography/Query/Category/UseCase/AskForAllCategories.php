<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Category\UseCase;

use MyMaps\Libraries\MessageBus\Query\Query;

final class AskForAllCategories implements Query
{
    private string $cartographer;

    public function __construct(string $cartographer)
    {
        $this->cartographer = $cartographer;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }
}
