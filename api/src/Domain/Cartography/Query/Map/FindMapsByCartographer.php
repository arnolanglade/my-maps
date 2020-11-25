<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface FindMapsByCartographer
{
    /**
     * @throws \LogicException
     */
    public function __invoke(string $cartographer): ReadModel;
}
