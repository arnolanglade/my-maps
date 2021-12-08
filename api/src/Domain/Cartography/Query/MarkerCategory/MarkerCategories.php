<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MarkerCategory;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface MarkerCategories
{
    /**
     * @throws \LogicException
     */
    public function askForAllCategories(): ReadModel;

    /**
     * @throws \LogicException
     */
    public function getAllMarkerCategoryDataGridRows(string $username): ReadModel;
}
