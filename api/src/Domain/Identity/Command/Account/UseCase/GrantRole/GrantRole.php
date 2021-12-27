<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\GrantRole;

use MyMaps\Domain\Identity\Command\Account\UseCase\AdministratorAwareMessage;
use MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule\ActionOnlyAvailableForAdmin;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['GrantRole', 'Business'])]
#[ActionOnlyAvailableForAdmin(groups: ['Business'])]
final class GrantRole implements Command, AdministratorAwareMessage
{
    public function __construct(
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule\UsernameShouldBeValid", 'validate'])]
        private string $administrator,
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule\UsernameShouldBeValid", 'validate'])]
        private string $user,
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule\RoleShouldBeValid", 'validate'])]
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
