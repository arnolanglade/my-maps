<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\Creation;

use MyMaps\Domain\Identity\Command\Account\Account;
use MyMaps\Domain\Identity\Command\Account\Accounts;

final class CreateAnAccountHandler
{
    public function __construct(private Accounts $accounts)
    {
    }

    public function __invoke(CreateAnAccount $command): void
    {
        $account = Account::create(
            $command->accountId(),
            $command->username(),
            $command->email(),
            $command->password(),
            $command->isAdmin()
        );
        $this->accounts->add($account);
    }
}
