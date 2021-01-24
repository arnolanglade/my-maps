<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Category\UseCase;

use MyMaps\Domain\Cartography\Query\Category\Category;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

final class AskForAllCategoriesHandler
{
    public function __invoke(AskForAllCategories $query): ReadModel
    {
        throw new \Exception();
    }
}
