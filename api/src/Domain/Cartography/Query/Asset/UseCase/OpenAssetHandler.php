<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Asset\UseCase;

use MyMaps\Domain\Cartography\Query\Asset\OpenAsset as Query;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenAssetHandler
{
    public function __construct(
        private Query $openAsset
    ) {
    }

    public function __invoke(OpenAsset $query): ReadModel
    {
        return ($this->openAsset)($query->mapId(), $query->filter(), $query->filename());
    }
}
