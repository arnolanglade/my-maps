<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Libraries\MessageBus\Command\Event;

final class MarkerCategoryIconChanged implements Event
{
    public function __construct(
        private MarkerCategoryCode $categoryCode,
        private Icon $icon
    ) {
    }

    public function categoryCode(): MarkerCategoryCode
    {
        return $this->categoryCode;
    }

    public function icon(): Icon
    {
        return $this->icon;
    }
}
