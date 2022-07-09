<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\MapGallery;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenMapGallery implements Query
{
    public function __construct(
        private string $cartographer,
        private string $mapId,
    ) {
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }
}
