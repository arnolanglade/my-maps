<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery\UseCase;

use MyMaps\Domain\Cartography\Query\MapGallery\OpenMapGallery as Query;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenMapGalleryHandler
{
    public function __construct(
        private Query $mapGallery
    ) {
    }

    public function __invoke(OpenMapGallery $query): ReadModel
    {
        return ($this->mapGallery)($query->mapId());
    }
}
