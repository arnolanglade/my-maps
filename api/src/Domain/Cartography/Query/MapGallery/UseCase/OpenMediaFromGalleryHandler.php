<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery\UseCase;

use MyMaps\Domain\Cartography\Query\MapGallery\MapGallery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenMediaFromGalleryHandler
{
    public function __construct(
        private MapGallery $mapGallery
    ) {
    }

    public function __invoke(OpenMediaFromGallery $query): ReadModel
    {
        return $this->mapGallery->open($query->mapId(), $query->filter(), $query->filename());
    }
}
