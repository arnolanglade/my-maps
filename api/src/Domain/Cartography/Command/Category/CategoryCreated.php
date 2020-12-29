<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Libraries\MessageBus\Command\Event;

final class CategoryCreated implements Event
{
    private CategoryCode $code;
    private Color $color;

    public function __construct(CategoryCode $code, Color $color)
    {
        $this->code = $code;
        $this->color = $color;
    }

    public function code(): CategoryCode
    {
        return $this->code;
    }

    public function color(): Color
    {
        return $this->color;
    }
}
