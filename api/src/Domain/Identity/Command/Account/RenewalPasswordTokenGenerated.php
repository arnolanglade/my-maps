<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

use MyMaps\Libraries\MessageBus\Command\Event;

final class RenewalPasswordTokenGenerated implements Event
{
    private AccountId $accountId;
    private Username $username;
    private Email $email;
    private RenewalPasswordToken $renewalPasswordToken;

    public function __construct(
        AccountId $accountId,
        Username $username,
        Email $email,
        RenewalPasswordToken $renewalPasswordToken
    ) {
        $this->accountId = $accountId;
        $this->username = $username;
        $this->email = $email;
        $this->renewalPasswordToken = $renewalPasswordToken;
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

    public function renewalPasswordToken(): RenewalPasswordToken
    {
        return $this->renewalPasswordToken;
    }
}
