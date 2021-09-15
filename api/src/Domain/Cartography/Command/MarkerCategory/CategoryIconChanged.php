<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Libraries\MessageBus\Command\Event;

final class CategoryIconChanged implements Event
{
    public function __construct(
        private CategoryCode $categoryCode,
        private Icon $icon
    ) {
    }

    public function categoryCode(): CategoryCode
    {
        return $this->categoryCode;
    }

    public function icon(): Icon
    {
        return $this->icon;
    }
}
