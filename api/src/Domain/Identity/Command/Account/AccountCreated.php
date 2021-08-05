<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

use MyMaps\Libraries\MessageBus\Command\Event;

final class AccountCreated implements Event
{
    public function __construct(
        private AccountId $accountId,
        private Username $username,
        private Email $email,
        private Password $password,
        private Role $role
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

    public function email(): Email
    {
        return $this->email;
    }

    public function password(): Password
    {
        return $this->password;
    }

    public function role(): Role
    {
        return $this->role;
    }
}
