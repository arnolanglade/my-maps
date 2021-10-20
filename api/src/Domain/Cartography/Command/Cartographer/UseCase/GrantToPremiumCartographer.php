<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer\UseCase;

use MyMaps\Libraries\MessageBus\Command\Command;

final class GrantToPremiumCartographer implements Command
{
    public function __construct(
        private string $administrator,
        private string $cartographer,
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
}
