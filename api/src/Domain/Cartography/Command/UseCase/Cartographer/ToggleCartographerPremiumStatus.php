<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Cartographer;

use MyMaps\Domain\OnlyPerformedAdministrator;
use MyMaps\Libraries\MessageBus\Command\Command;

final class ToggleCartographerPremiumStatus implements Command, OnlyPerformedAdministrator
{
    public function __construct(
        public string $administrator,
        public string $cartographer,
        public bool $isPremium,
    ) {
    }

    public function administrator(): string
    {
        return $this->administrator;
    }
}
