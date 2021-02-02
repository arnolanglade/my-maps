<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Libraries\MessageBus\Command\Event;

final class CategoryIconChanged implements Event
{
    private CategoryCode $categoryCode;
    private Icon $icon;

    public function __construct(CategoryCode $categoryCode, Icon $icon)
    {
        $this->categoryCode = $categoryCode;
        $this->icon = $icon;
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
