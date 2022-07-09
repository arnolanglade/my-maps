<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\Cartographer;

use MyMaps\Libraries\MessageBus\Query\Query;

final class AskForAllCartographers implements Query
{
    public function __construct(private string $cartographer)
    {
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }
}
