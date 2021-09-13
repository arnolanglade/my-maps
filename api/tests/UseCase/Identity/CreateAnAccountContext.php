<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Identity;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Identity\Command\Account\Account;
use MyMaps\Domain\Identity\Command\Account\Username;
use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Domain\Identity\Command\Notification\AccountCreatedNotification;
use MyMaps\Domain\Identity\Command\Notification\AskForNewPasswordNotification;
use MyMaps\Domain\Identity\Command\Notification\SendNotification;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\MessageValidationContext;

class CreateAnAccountContext implements Context
{
    private CommandBus $commandBus;
    private Accounts $accounts;
    private MessageValidationContext $validator;
    private SendNotification $sendNotification;

    public function __construct(
        CommandBus $commandBus,
        Accounts $accounts,
        MessageValidationContext $validator,
        SendNotification $sendNotification,
        private HttpClient $httpClient,
    ) {
        $this->commandBus = $commandBus;
        $this->accounts = $accounts;
        $this->validator = $validator;
        $this->sendNotification = $sendNotification;
    }

    /**
     * @Given Pepito has already an account with the username pepito
     * @When Pepito creates an account with valid data
     */
    public function anUserWithoutAnAccountCreatesAnAccount(): void
    {
        $this->httpClient->post(
            'create_an_account',
            [],
            [
                'accountId' => 'df0a103f-69c1-4753-89e1-503af0a12894',
                'username' => 'arn0',
                'email' => 'al@gmail.com',
                'password' => 'Password1',
                'secondPassword' => 'Password1'
            ]
        );
    }

    /**
     * @When Pepito tries to creates an account with two different passwords
     */
    public function PepitoTriesToCreatesAnAccountWithAValidEmailAndTwoDifferentPasswords(): void
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'arn0',
                'laure@gmail.com',
                'Password1',
                'Wrongpassword1'
            )
        );
    }

    /**
     * @When Pepito tries to creates an account with a invalid email
     */
    public function PepitoTriesToCreatesAnAccountWithAInvalidEmailAndValidPasswords()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'arn0',
                'wrongEmail',
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @When Pepito tries to creates an account with a invalid username
     */
    public function PepitoTriesToCreatesAnAccountWithAInvalidEmailAndValidUsername()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'di',
                'wrongEmail',
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @When Pepito tries to creates an account with a invalid password
     */
    public function PepitoTriesToCreatesAnAccountWithAInvalidPassword()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'arn0',
                'laure@gmail.com',
                'password',
                'password'
            )
        );
    }

    /**
     * @When Pepito tries to creates another account with the same username
     */
    public function PepitoTriesToCreatesAnotherAccountWithTheSameEmail()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'arn0',
                'laure@gmail.com',
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @Then Pepito has an account to access the application
     */
    public function heHasAnAccountToAccessTheApplication(): void
    {
        $account = $this->accounts->getByUsername(new Username('arn0'));
        $expectedAccount = Account::create(
            'df0a103f-69c1-4753-89e1-503af0a12894',
            'arn0',
            'al@gmail.com',
            'Password1',
            false
        );

        if (!$account->hasSameState($expectedAccount)) {
            throw new \Exception('The user can not create an account');
        }
    }

    /**
     * @Then A notification to welcome him is sent to Pepito
     */
    public function aNotificationToWelcomeHimIsSentToPepito()
    {
        if (!$this->sendNotification->isSentTo(AccountCreatedNotification::class,'al@gmail.com')) {
            throw new \Exception('The notification has not been sent');
        }
    }
}
