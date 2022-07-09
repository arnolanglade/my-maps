<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\GetMapGallery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenMapGalleryHandler
{
    public function __construct(
        private GetMapGallery $getMapGallery
    ) {
    }

    public function __invoke(OpenMapGallery $query): ReadModel
    {
        return ($this->getMapGallery)($query->mapId());
    }
}
