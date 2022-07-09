<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\MarkerCategory;

use MyMaps\Domain\Cartography\Query\MarkerCategory\GetAllMarkerCategoryDataGridRows as Query;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class GetAllMarkerCategoryDataGridRowsHandler
{
    public function __construct(private Query $aquery)
    {
    }

    public function __invoke(GetAllMarkerCategoryDataGridRows $query): ReadModel
    {
        return ($this->aquery)($query->cartographer());
    }
}
