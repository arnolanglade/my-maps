<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category\UseCase\ChangeIcon;

use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\CategoryCode;

final class ChangeCategoryIconHandler
{
    public function __construct(private Categories $categories)
    {
    }

    public function __invoke(ChangeCategoryIcon $command): void
    {
        $category = $this->categories->get(new CategoryCode($command->categoryCode()));
        $category->changeIcon($command->icon());
        $this->categories->add($category);
    }
}
