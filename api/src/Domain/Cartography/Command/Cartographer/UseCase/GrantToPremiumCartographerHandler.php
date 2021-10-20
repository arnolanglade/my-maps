<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer\UseCase;

use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;

final class GrantToPremiumCartographerHandler
{
    public function __construct(
        private Cartographers $cartographers,
    ) {
    }

    public function __invoke(GrantToPremiumCartographer $command): void
    {
        $cartographer = $this->cartographers->get(new Username($command->cartographer()));
        $cartographer->grantToPremiumCartographer($command->isPremium());

        $this->cartographers->add($cartographer);
    }
}
