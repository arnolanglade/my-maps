<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

use MyMaps\Libraries\MessageBus\Command\Event;

final class AccountCreated implements Event
{
    private AccountId $accountId;
    private Username $username;
    private Email $email;
    private Password $password;

    public function __construct(
        AccountId $accountId,
        Username $username,
        Email $email,
        Password $password
    ) {
        $this->accountId = $accountId;
        $this->username = $username;
        $this->email = $email;
        $this->password = $password;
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
}
