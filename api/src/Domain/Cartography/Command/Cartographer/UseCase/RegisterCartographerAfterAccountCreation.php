<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer\UseCase;

use MyMaps\Domain\Cartography\Command\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Identity\Command\Account\AccountCreated;

class RegisterCartographerAfterAccountCreation
{
    private Cartographers $cartographers;

    public function __construct(Cartographers $cartographers)
    {
        $this->cartographers = $cartographers;
    }

    public function __invoke(AccountCreated $event): void
    {
        $cartographer = Cartographer::register(
            (string) $event->username(),
            (string) $event->email(),
            (bool) ((string) $event->role())
        );

        $this->cartographers->add($cartographer);
    }
}
