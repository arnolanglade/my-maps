<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Cartographer\UseCase;
use MyMaps\Domain\Identity\Write\Account\Account;
use MyMaps\Domain\Identity\Write\Account\Accounts;

final class RegisterCartographerHandler
{
    public function __invoke(RegisterCartographer $command): void
    {
    }
}
