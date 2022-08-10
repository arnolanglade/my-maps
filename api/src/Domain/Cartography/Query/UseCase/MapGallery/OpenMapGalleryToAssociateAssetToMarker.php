<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\MapGallery;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenMapGalleryToAssociateAssetToMarker implements Query
{
    public function __construct(
        public string $cartographer,
        public string $mapId,
        public string $markerId,
    ) {
    }
}
