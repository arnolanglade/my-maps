<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Cartographer;

use MyMaps\Domain\AdministratorAwareMessage;
use MyMaps\Domain\Cartography\Command\UseCase\ValidationRule;
use MyMaps\Libraries\MessageBus\Command\Command;

#[ValidationRule\ActionCanOnlyBePerformedByAnAdministrator()]
final class ToggleCartographerPremiumStatus implements Command, AdministratorAwareMessage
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
