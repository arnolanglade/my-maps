<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword;

use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\RenewalPasswordToken;

final class ResetPasswordHandler
{
    private Accounts $accounts;

    public function __construct(Accounts $accounts)
    {
        $this->accounts = $accounts;
    }

    public function __invoke(ResetPassword $command): void
    {
        $account = $this->accounts->getByToken(new RenewalPasswordToken($command->token()));
        $account->resetPassword($command->password());
        $this->accounts->add($account);
    }
}
