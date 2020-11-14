<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword;

final class AskForNewPassword
{
    private string $email;

    public function __construct(string $email)
    {
        $this->email = $email;
    }

    public function email(): string
    {
        return $this->email;
    }
}
