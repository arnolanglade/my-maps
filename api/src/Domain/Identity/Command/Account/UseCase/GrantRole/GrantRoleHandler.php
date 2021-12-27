<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\GrantRole;

use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\Username;

final class GrantRoleHandler
{
    public function __construct(private Accounts $accounts)
    {
    }

    public function __invoke(GrantRole $command): void
    {
        $account = $this->accounts->getByUsername(new Username($command->user()));
        $account->grantRole($command->role());

        $this->accounts->add($account);
    }
}
