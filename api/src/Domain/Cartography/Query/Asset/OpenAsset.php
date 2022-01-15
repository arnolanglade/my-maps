<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Asset;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface OpenAsset
{
    /**
     * @throws UnknownAsset
     */
    public function __invoke(string $mapId, string $filter, string $fileName): ReadModel;
}
