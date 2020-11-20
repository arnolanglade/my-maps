<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Cartographer\UseCase;

use MyMaps\Domain\Cartography\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Cartographer\Cartographers;

final class RegisterCartographerHandler
{
    private Cartographers $cartographers;

    public function __construct(Cartographers $cartographers)
    {
        $this->cartographers = $cartographers;
    }

    public function __invoke(RegisterCartographer $command): void
    {
        $cartographer = Cartographer::register($command->username(), $command->email());

        $this->cartographers->add($cartographer);
    }
}
