<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\GrantRole;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

final class GrantRole implements Command
{
    public function __construct(
        private string $administrator,
        private string $user,
        private string $role,
    ) {
    }

    public function user(): string
    {
        return $this->user;
    }

    public function administrator(): string
    {
        return $this->administrator;
    }

    public function role(): string
    {
        return $this->role;
    }
}
