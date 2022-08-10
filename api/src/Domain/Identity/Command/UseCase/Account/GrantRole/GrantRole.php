<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\UseCase\Account\GrantRole;

use MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\ActionOnlyAvailableForAdmin;
use MyMaps\Domain\OnlyPerformedAdministrator;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['GrantRole', 'Business'])]
#[ActionOnlyAvailableForAdmin(groups: ['Business'])]
final class GrantRole implements Command, OnlyPerformedAdministrator
{
    public function __construct(
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\UsernameShouldBeValid", 'validate'])]
        private string $administrator,
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\UsernameShouldBeValid", 'validate'])]
        private string $user,
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\RoleShouldBeValid", 'validate'])]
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
