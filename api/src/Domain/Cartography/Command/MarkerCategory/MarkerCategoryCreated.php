<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Libraries\MessageBus\Command\Event;

final class MarkerCategoryCreated implements Event
{
    public function __construct(
        private MarkerCategoryCode $code,
        private Icon $icon
    ) {
    }

    public function code(): MarkerCategoryCode
    {
        return $this->code;
    }

    public function icon(): Icon
    {
        return $this->icon;
    }
}
