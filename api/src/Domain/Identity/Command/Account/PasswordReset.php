<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

use MyMaps\Libraries\MessageBus\Command\Event;

final class PasswordReset implements Event
{
    public function __construct(
        private AccountId $accountId,
        private Username $username,
        private Password $password,
        private Password $oldPassword
    ) {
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
