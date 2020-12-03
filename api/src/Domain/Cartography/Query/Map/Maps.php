<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface Maps
{
    /**
     * @throws \LogicException
     */
    public function findByCartographer(string $cartographer): ReadModel;
}
