<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

interface MapGallery
{
    /**
     * @throws \LogicException
     */
    public function open(string $mapId, string $filter, string $fileName): ReadModel;

    public function openGallery(string $mapId): SetOfReadModel;
}
