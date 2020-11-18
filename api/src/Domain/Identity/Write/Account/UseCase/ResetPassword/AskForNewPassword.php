<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword;

final class AskForNewPassword
{
    private string $email;
    public string $renewalPasswordToken;

    public function __construct(string $email, string $renewalPasswordToken)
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
