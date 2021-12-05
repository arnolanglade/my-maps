<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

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
     * @return \Generator<int,Map, mixed, void>
     *
     * @throws \LogicException
     */
    public function all(): \Generator;
}
