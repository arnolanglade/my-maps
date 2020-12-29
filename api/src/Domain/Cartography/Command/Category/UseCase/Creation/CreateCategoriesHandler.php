<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category\UseCase\Creation;

use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\Category;

final class CreateCategoriesHandler
{
    private Categories $categories;

    public function __construct(Categories $categories)
    {
        $this->categories = $categories;
    }

    public function __invoke(CreateCategories $command): void
    {
        $categories = \array_map(
            fn (string $categoryCode) => Category::fromCode($categoryCode),
            $command->categoryCodes()
        );

        $this->categories->add(...$categories);
    }
}
