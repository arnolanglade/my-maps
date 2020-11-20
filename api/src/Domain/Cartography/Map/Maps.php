<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Map;

interface Maps
{
    /**
     * @throws \LogicException
     * @throws UnknownMap
     */
    public function get( $mapName);

    /**
     * @throws \LogicException
     */
    public function add( $map): void;
}
