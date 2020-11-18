<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword;

final class ChangePassword
{
    private string $password;
    private string $token;

    public function __construct(string $password, string $token)
    {
        $this->password = $password;
        $this->token = $token;
    }

    public function password(): string
    {
        return $this->password;
    }

    public function token(): string
    {
        return $this->token;
    }
}
