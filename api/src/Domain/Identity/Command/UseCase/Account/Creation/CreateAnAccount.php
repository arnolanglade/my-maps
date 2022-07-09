<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\UseCase\Account\Creation;

use MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\UsernameShouldBeUnique;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['CreateAnAccount', 'Business'])]
#[Assert\Callback(["MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\BothPasswordShouldMatch", 'validate'])]
final class CreateAnAccount implements Command
{
    public function __construct(
        public string $accountId,
        #[UsernameShouldBeUnique(groups: ['Business'])]
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\UsernameShouldBeValid", 'validate'])]
        private string $username,
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\EmailShouldBeValid", 'validate'])]
        private string $email,
        private string $password,
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\PasswordShouldBeValid", 'validate'])]
        private string $secondPassword,
    ) {
    }

    public function accountId(): string
    {
        return $this->accountId;
    }

    public function username(): string
    {
        return $this->username;
    }

    public function email(): string
    {
        return $this->email;
    }

    public function password(): string
    {
        return $this->password;
    }

    public function secondPassword(): string
    {
        return $this->secondPassword;
    }
}
