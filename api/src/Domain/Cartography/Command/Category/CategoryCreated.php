<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Libraries\MessageBus\Command\Event;

final class CategoryCreated implements Event
{
    private CategoryCode $code;
    private Icon $icon;

    public function __construct(CategoryCode $code, Icon $icon)
    {
        $this->code = $code;
        $this->icon = $icon;
    }

    public function code(): CategoryCode
    {
        return $this->code;
    }

    public function icon(): Icon
    {
        return $this->icon;
    }
}
