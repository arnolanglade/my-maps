<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

final class AskForNewPassword implements Command
{
    /** @Assert\Callback({"MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule\Superficial\EmailShouldBeValid", "validate"}) */
    private string $email;
    public string $renewalPasswordToken;

    public function __construct(string $email, string $renewalPasswordToken = '')
    {
        $this->email = $email;
        $this->renewalPasswordToken = $renewalPasswordToken;
    }

    public function email(): string
    {
        return $this->email;
    }

    public function renewalPasswordToken(): string
    {
        return $this->renewalPasswordToken;
    }
}
