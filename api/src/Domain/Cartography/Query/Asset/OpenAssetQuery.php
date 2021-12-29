<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Asset;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface OpenAssetQuery
{
    /**
     * @throws \LogicException
     */
    public function open(string $mapId, string $filter, string $fileName): ReadModel;
}
