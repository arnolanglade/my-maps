<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\GetMapGalleryForMarker;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenMapGalleryForMarkerHandler
{
    public function __construct(
        private GetMapGalleryForMarker $getMapGalleryForMarker,
    ) {
    }

    public function __invoke(OpenMapGalleryForMarker $query): ReadModel
    {
        return ($this->getMapGalleryForMarker)($query->mapId, $query->markerId);
    }
}
