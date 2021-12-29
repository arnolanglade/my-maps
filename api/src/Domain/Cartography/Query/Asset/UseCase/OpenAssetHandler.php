<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Asset\UseCase;

use MyMaps\Domain\Cartography\Query\Asset\OpenAssetQuery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenAssetHandler
{
    public function __construct(
        private OpenAssetQuery $assetGallery
    ) {
    }

    public function __invoke(OpenAsset $query): ReadModel
    {
        return $this->assetGallery->open($query->mapId(), $query->filter(), $query->filename());
    }
}
