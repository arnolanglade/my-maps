<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface MapGallery
{
    /**
     * @throws \LogicException
     */
    public function open(string $mapId, string $fileName): ReadModel;
}
