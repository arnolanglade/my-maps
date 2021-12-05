<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Infrastructure\Cartography\Map\Storage\Command\PostgreSqlMaps;

interface Maps
{
    /**
     * @throws \LogicException
     * @throws UnknownMap
     */
    public function get(MapId $mapMapId): Map;

    /**
     * @throws \LogicException
     */
    public function add(Map $map): void;

    /**
     * @throws \LogicException
     */
    public function all(): \Generator;
}
