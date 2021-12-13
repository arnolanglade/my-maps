<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory;

interface MarkerCategories
{
    /**
     * @throws \LogicException
     * @throws UnknownMarkerCategory
     */
    public function get(MarkerCategoryCode $categoryCode): MarkerCategory;

    /**
     * @throws \LogicException
     */
    public function add(MarkerCategory ...$category): void;
}
