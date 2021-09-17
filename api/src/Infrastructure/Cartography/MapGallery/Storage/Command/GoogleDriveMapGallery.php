<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Command;

use MyMaps\Domain\Cartography\Command\MapGallery\MapGallery;
use MyMaps\Libraries\MessageBus\Command\EventBus;

class GoogleDriveMapGallery implements MapGallery
{
    public function __construct(
        private EventBus $eventBus
    ) {
    }

    public function get($path)
    {
        throw new \Exception();
    }

    public function add($media): void
    {
        throw new \Exception();
    }
}
