<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Cartographer;

use MyMaps\Domain\Cartography\Command\UseCase\ValidationRule;
use MyMaps\Libraries\MessageBus\Command\Command;

#[ValidationRule\ActionCanOnlyBePerformedByAnAdministrator()]
final class ToggleCartographerPremiumStatus implements Command
{
    public function __construct(
        private string $administrator,
        private string $cartographer,
        private bool $isPremium,
    ) {
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    public function administrator(): string
    {
        return $this->administrator;
    }

    public function isPremium(): bool
    {
        return $this->isPremium;
    }
}
