<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Category\UseCase;

use MyMaps\Domain\Cartography\Query\Category\Categories;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class AskForAllCategoriesHandler
{
    public function __construct(private Categories $categories)
    {
    }

    public function __invoke(AskForAllCategories $query): ReadModel
    {
        return $this->categories->all();
    }
}
