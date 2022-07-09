<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\Asset;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenAsset implements Query
{
    public function __construct(
        public string $cartographer,
        public string $mapId,
        public string $filename,
        public string $filter,
    ) {
    }
}
