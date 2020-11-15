<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account;

final class RenewalPasswordTokenGenerated
{
    private AccountId $accountId;
    private Username $username;
    private Email $email;

    public function __construct(
        AccountId $accountId,
        Username $username,
        Email $email
    ) {
        $this->accountId = $accountId;
        $this->username = $username;
        $this->email = $email;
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
}
