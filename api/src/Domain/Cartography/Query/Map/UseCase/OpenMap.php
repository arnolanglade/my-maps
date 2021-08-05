<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map\UseCase;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenMap implements Query
{
    public function __construct(
        private string $mapId,
        private string $cartographer
    ) {
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }
}
