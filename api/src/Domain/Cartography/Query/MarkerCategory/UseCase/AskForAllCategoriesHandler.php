<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MarkerCategory\UseCase;

use MyMaps\Domain\Cartography\Query\MarkerCategory\MarkerCategories;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class AskForAllCategoriesHandler
{
    public function __construct(private MarkerCategories $categories)
    {
    }

    public function __invoke(AskForAllCategories $query): ReadModel
    {
        return $this->categories->askForAllCategories();
    }
}
