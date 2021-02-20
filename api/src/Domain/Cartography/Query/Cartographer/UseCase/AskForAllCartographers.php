<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\UseCase;

use MyMaps\Libraries\MessageBus\Query\Query;

final class AskForAllCartographers implements Query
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
