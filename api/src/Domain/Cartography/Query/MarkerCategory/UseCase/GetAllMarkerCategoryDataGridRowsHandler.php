<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MarkerCategory\UseCase;

use MyMaps\Domain\Cartography\Query\MarkerCategory\Categories;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class GetAllMarkerCategoryDataGridRowsHandler
{
    public function __construct(private Categories $categories)
    {
    }

    public function __invoke(GetAllMarkerCategoryDataGridRows $query): ReadModel
    {
        return $this->categories->getAllMarkerCategoryDataGridRows($query->cartographer());
    }
}
