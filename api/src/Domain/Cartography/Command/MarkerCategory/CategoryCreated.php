<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Libraries\MessageBus\Command\Event;

final class CategoryCreated implements Event
{
    public function __construct(
        private CategoryCode $code,
        private Icon $icon
    ) {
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
