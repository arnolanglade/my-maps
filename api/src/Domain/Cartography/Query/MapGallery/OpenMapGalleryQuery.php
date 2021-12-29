<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface OpenMapGalleryQuery
{
    /**
     * @throws \LogicException
     */
    public function openGallery(string $mapId): ReadModel;
}
