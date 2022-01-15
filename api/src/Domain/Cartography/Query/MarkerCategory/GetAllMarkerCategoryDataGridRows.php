<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MarkerCategory;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface GetAllMarkerCategoryDataGridRows
{
    /**
     * @throws \LogicException
     */
    public function __invoke(string $username): ReadModel;
}
