<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

interface Categories
{
    /**
     * @throws \LogicException
     * @throws UnknownCartographer
     */
    public function get(CategoryCode $categoryCode): Category;

    /**
     * @throws \LogicException
     */
    public function add(Category $category): void;
}
