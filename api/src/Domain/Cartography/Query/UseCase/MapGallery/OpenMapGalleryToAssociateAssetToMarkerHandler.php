<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\GetMapGalleryToAssociateAssetToMarker;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenMapGalleryToAssociateAssetToMarkerHandler
{
    public function __construct(
        private GetMapGalleryToAssociateAssetToMarker $getMapGalleryForMarker,
    ) {
    }

    public function __invoke(OpenMapGalleryToAssociateAssetToMarker $query): ReadModel
    {
        return ($this->getMapGalleryForMarker)($query->mapId, $query->markerId);
    }
}
