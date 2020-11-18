<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword;

use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Write\Account\UnknownAccount;

final class AskForNewPasswordHandler
{
    private Accounts $accounts;

    public function __construct(Accounts $accounts)
    {
        $this->accounts = $accounts;
    }

    public function __invoke(AskForNewPassword $command): void
    {
        try {
            $account = $this->accounts->getByEmail(new Email($command->email()));
            $account->askForNewPassword(new RenewalPasswordToken($command->renewalPasswordToken()));
            $this->accounts->add($account);
        } catch (UnknownAccount $e) {
        }
    }
}
