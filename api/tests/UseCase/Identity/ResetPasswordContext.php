<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Identity;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword\AskForNewPassword;
use MyMaps\Domain\Identity\Write\Account\Username;
use MyMaps\Libraries\MessageBus\MessageBus;

class ResetPasswordContext implements Context
{
    private MessageBus $commandBus;
    private Accounts $accounts;

    public function __construct(MessageBus $commandBus, Accounts $accounts)
    {
        $this->commandBus = $commandBus;
        $this->accounts = $accounts;
    }


    /**
     * @Given Pepito has an account with the email :email
     */
    public function pepitoHasAnAccountWithTheEmail($email)
    {
        $this->commandBus->handle(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'Pepito',
                $email,
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @When Pepito wants to reset his password with the email :email
     */
    public function pepitoWantsToResetHisPasswordWithTheEmail($email)
    {
        $this->commandBus->handle(
            new AskForNewPassword($email)
        );
    }

    /**
     * @Then A renewal password token is generated
     */
    public function aRenewalPasswordTokenIsGenerated()
    {
        $account = $this->accounts->getByUsername(new Username('Pepito'));

        if (!$account->isRenewalPasswordTokenGenerated()) {
            throw new \Exception('The account does not have a renewal token');
        }
    }
}
