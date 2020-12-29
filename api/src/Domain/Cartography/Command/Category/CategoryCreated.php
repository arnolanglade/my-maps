<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Libraries\MessageBus\Command\Event;

final class CategoryCreated implements Event
{
    private string $code;
    private string $color;

    public function __construct(string $code, string $color)
    {
        $this->code = $code;
        $this->color = $color;
    }
}
