<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

use MyMaps\Libraries\MessageBus\Command\Event;

final class UserGrantedToNewRole implements Event
{
    public function __construct(
        private AccountId $accountId,
        private Role $role,
    ) {
    }

    public function accountId(): AccountId
    {
        return $this->accountId;
    }

    public function email(): Role
    {
        return $this->role;
    }
}
