<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Asset\UseCase;

use MyMaps\Domain\Cartography\Command\Asset\Asset;
use MyMaps\Domain\Cartography\Command\Asset\AssetGallery;

final class AddAssetToGalleryHandler
{
    public function __construct(
        private AssetGallery $mapGallery
    ) {
    }

    public function __invoke(AddAssetToGallery $command): void
    {
        $asset = new Asset(
            $command->assetId(),
            $command->mapId(),
            $command->fileName(),
            $command->width(),
            $command->height(),
            $command->content(),
            $command->cartographer(),
        );

        $this->mapGallery->add($asset);
    }
}
