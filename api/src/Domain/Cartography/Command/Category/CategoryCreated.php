<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Libraries\MessageBus\Command\Event;

final class CategoryCreated implements Event
{
    private CategoryCode $code;

    public function __construct(CategoryCode $code)
    {
        $this->code = $code;
    }

    public function code(): CategoryCode
    {
        return $this->code;
    }
}
