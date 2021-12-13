<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory\UseCase\ChangeIcon;

use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategories;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;

final class ChangeCategoryIconHandler
{
    public function __construct(private MarkerCategories $categories)
    {
    }

    public function __invoke(ChangeCategoryIcon $command): void
    {
        $category = $this->categories->get(new MarkerCategoryCode($command->categoryCode()));
        $category->changeIcon($command->icon());
        $this->categories->add($category);
    }
}
