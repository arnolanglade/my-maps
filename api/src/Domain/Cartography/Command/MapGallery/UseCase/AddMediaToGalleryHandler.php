<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MapGallery\UseCase;

use MyMaps\Domain\Cartography\Command\MapGallery\MapGallery;
use MyMaps\Domain\Cartography\Command\MapGallery\Media;

final class AddMediaToGalleryHandler
{
    public function __construct(
        private MapGallery $mapGallery
    ) {
    }

    public function __invoke(AddMediaToGallery $command): void
    {
        $media = new Media(
            $command->mapId(),
            $command->fileName(),
            $command->width(),
            $command->height(),
            $command->content(),
        );

        $this->mapGallery->add($media);
    }
}
