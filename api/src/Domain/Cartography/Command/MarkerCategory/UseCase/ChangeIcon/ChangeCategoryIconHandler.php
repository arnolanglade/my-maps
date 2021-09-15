<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory\UseCase\ChangeIcon;

use MyMaps\Domain\Cartography\Command\MarkerCategory\Categories;
use MyMaps\Domain\Cartography\Command\MarkerCategory\CategoryCode;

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
