<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

final class PasswordReset
{
    private AccountId $accountId;
    private Username $username;
    private Password $password;
    private Password $oldPassword;

    public function __construct(
        AccountId $accountId,
        Username $username,
        Password $password,
        Password $oldPassword
    ) {
        $this->accountId = $accountId;
        $this->username = $username;
        $this->password = $password;
        $this->oldPassword = $oldPassword;
    }

    public function accountId(): AccountId
    {
        return $this->accountId;
    }

    public function username(): Username
    {
        return $this->username;
    }

    public function password(): Password
    {
        return $this->password;
    }

    public function secondPassword(): Password
    {
        return $this->oldPassword;
    }
}
