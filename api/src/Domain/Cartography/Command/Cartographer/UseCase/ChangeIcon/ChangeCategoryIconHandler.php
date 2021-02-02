<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer\UseCase\ChangeIcon;

use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\CategoryCode;

final class ChangeCategoryIconHandler
{
    private Categories $categories;

    public function __construct(Categories $categories)
    {
        $this->categories = $categories;
    }

    public function __invoke(ChangeCategoryIcon $command): void
    {
        $category = $this->categories->get(new CategoryCode($command->category()));
        $category->changeIcon($command->icon());
        $this->categories->add($category);
    }
}
