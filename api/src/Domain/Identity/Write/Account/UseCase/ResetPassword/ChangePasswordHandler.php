<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword;

use MyMaps\Domain\Identity\Write\Account\Accounts;

final class ChangePasswordHandler
{
    private Accounts $accounts;

    public function __construct(Accounts $accounts)
    {
        $this->accounts = $accounts;
    }

    public function __invoke(ChangePassword $command): void
    {
        $account = $this->accounts->getByToken($command->token());
        $account->changePassword($command->password());
        $this->accounts->add($account);
    }
}
