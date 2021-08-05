<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword;

use MyMaps\Libraries\MessageBus\Command\Command;
use MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword\ValidationRule;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(["ResetMyPassword", "Business"])]
#[Assert\Callback(["MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule\Superficial\BothPasswordShouldMatch", "validate"])]
final class ResetMyPassword implements Command
{
    public function __construct(
        #[Assert\Callback(["MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule\Superficial\PasswordShouldBeValid", "validate"])]
        private string $password,
        private string $secondPassword,
        #[ValidationRule\RenewalPasswordTokenShouldBeGenerated(groups: ['Business'])]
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
