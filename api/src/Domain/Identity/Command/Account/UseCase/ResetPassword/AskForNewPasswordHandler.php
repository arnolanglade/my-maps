<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword;

use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;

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
