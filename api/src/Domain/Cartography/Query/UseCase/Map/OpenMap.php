<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\Map;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenMap implements Query
{
    public function __construct(
        public string $mapId,
        public string $cartographer,
        public bool $accessibleThroughLink,
    ) {
    }
}
