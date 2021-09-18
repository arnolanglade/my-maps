<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Command;

use MyMaps\Domain\Cartography\Command\MapGallery\MapGallery;
use MyMaps\Domain\Cartography\Command\MapGallery\Media;
use MyMaps\Libraries\MessageBus\Command\EventBus;

class GoogleDriveMapGallery implements MapGallery
{
    public function __construct(
        private EventBus $eventBus
    ) {
    }

    public function get(string $path): Media
    {
        throw new \Exception();
    }

    public function add(Media $media): void
    {
        throw new \Exception();
    }
}
