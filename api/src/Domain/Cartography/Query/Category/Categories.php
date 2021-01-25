<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Category;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface Categories
{
    public function all(): ReadModel;
}
