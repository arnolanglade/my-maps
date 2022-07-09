<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\UseCase\Account\ResetPassword;

use MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\RenewalPasswordTokenShouldBeGenerated;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['ResetMyPassword', 'Business'])]
#[Assert\Callback(["MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\BothPasswordShouldMatch", 'validate'])]
final class ResetMyPassword implements Command
{
    public function __construct(
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule\PasswordShouldBeValid", 'validate'])]
        private string $password,
        private string $secondPassword,
        #[RenewalPasswordTokenShouldBeGenerated(groups: ['Business'])]
        private string $token
    ) {
    }

    public function password(): string
    {
        return $this->password;
    }

    public function secondPassword(): string
    {
        return $this->secondPassword;
    }

    public function token(): string
    {
        return $this->token;
    }
}
