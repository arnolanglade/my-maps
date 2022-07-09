<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\MarkerCategory;

use MyMaps\Domain\Cartography\Query\MarkerCategory\AskForAllCategories as Query;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class AskForAllCategoriesHandler
{
    public function __construct(private Query $query)
    {
    }

    public function __invoke(AskForAllCategories $query): ReadModel
    {
        return ($this->query)();
    }
}
