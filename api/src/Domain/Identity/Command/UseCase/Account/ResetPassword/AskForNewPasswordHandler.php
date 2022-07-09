<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\UseCase\Account\ResetPassword;

use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;

final class AskForNewPasswordHandler
{
    public function __construct(private Accounts $accounts)
    {
    }

    public function __invoke(AskForNewPassword $command): void
    {
        try {
            $account = $this->accounts->getByEmail(new Email($command->email()));
            $account->askForNewPassword(new RenewalPasswordToken($command->renewalPasswordToken()));
            $this->accounts->add($account);
        } catch (UnknownAccount) {
        }
    }
}
