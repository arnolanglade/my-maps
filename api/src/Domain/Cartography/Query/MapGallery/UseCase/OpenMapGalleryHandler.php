<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery\UseCase;

use MyMaps\Domain\Cartography\Query\MapGallery\OpenMapGalleryQuery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenMapGalleryHandler
{
    public function __construct(
        private OpenMapGalleryQuery $mapGallery
    ) {
    }

    public function __invoke(OpenMapGallery $query): ReadModel
    {
        return $this->mapGallery->openGallery($query->mapId());
    }
}
