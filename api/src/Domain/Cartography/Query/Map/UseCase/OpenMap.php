<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map\UseCase;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenMap implements Query
{
    private string $mapId;

    public function __construct(string $mapId)
    {
        $this->mapId = $mapId;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }
}
