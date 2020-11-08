<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase;

use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\Account;

class CreateAnAccountHandler
{
    private Accounts $accounts;

    public function __construct(Accounts $accounts)
    {
        $this->accounts = $accounts;
    }

    public function __invoke(CreateAnAccount $command): void
    {
        $account = Account::create(
            $command->accountId(),
            $command->username(),
            $command->email(),
            $command->password()
        );
        $this->accounts->add($account);
    }
}
