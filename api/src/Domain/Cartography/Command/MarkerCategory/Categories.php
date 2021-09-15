<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory;

interface Categories
{
    /**
     * @throws \LogicException
     * @throws UnknownCategory
     */
    public function get(CategoryCode $categoryCode): Category;

    /**
     * @throws \LogicException
     */
    public function add(Category ...$category): void;
}
