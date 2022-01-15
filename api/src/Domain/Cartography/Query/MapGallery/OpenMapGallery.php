<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface OpenMapGallery
{
    /**
     * @throws \LogicException
     */
    public function __invoke(string $mapId): ReadModel;
}
