<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Identity;

use Behat\Behat\Context\Context;
use MyMaps\Domain\Identity\Write\Account\Account;
use MyMaps\Domain\Identity\Write\Account\Username;
use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\UseCase\CreateAnAccount;
use MyMaps\Libraries\MessageBus\MessageBus;
use MyMaps\Tests\UseCase\MessageValidationContext;

class CreateAnAccountContext implements Context
{
    private const ID = 'df0a103f-69c1-4753-89e1-503af0a12894';
    private const USERNAME = 'arn0';
    private const PASSWORD = 'Password1';
    private MessageBus $commandBus;
    private Accounts $accounts;
    private MessageValidationContext $validator;

    public function __construct(MessageBus $commandBus, Accounts $accounts, MessageValidationContext $validator)
    {
        $this->commandBus = $commandBus;
        $this->accounts = $accounts;
        $this->validator = $validator;
    }

    /**
     * @Given Pepito has an account on shared Share Catalogs
     * @When Pepito wants to creates an account with a valid email and valid password
     */
    public function anUserWithoutAnAccountCreatesAnAccount(): void
    {
        $this->commandBus->handle(
            new CreateAnAccount(
                self::ID,
                self::USERNAME,
                'al@gmail.com',
                self::PASSWORD,
                self::PASSWORD
            )
        );
    }

    /**
     * @When Pepito wants to creates an account with a valid email and two different passwords
     */
    public function PepitoWantsToCreatesAnAccountWithAValidEmailAndTwoDifferentPasswords(): void
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                self::ID,
                self::USERNAME,
                'laure@gmail.com',
                'Password1',
                'Wrongpassword1'
            )
        );
    }

    /**
     * @When Pepito wants to creates an account with a invalid email
     */
    public function PepitoWantsToCreatesAnAccountWithAInvalidEmailAndValidPasswords()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                self::ID,
                self::USERNAME,
                'wrongEmail',
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @When Pepito wants to creates an account with a invalid username
     */
    public function PepitoWantsToCreatesAnAccountWithAInvalidEmailAndValidUsername()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                self::ID,
                'di',
                'wrongEmail',
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @When Pepito wants to creates an account with a invalid password
     */
    public function PepitoWantsToCreatesAnAccountWithAInvalidPassword()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                self::ID,
                self::USERNAME,
                'laure@gmail.com',
                'password',
                'password'
            )
        );
    }

    /**
     * @When Pepito wants to creates another account with the same email
     */
    public function PepitoWantsToCreatesAnotherAccountWithTheSameEmail()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                self::ID,
                self::USERNAME,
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
        $account = $this->accounts->getByUsername(new Username(self::USERNAME));
        $expectedAccount = Account::create(self::ID,self::USERNAME, 'al@gmail.com', self::PASSWORD);

        if (!$account->hasSameState($expectedAccount)) {
            throw new \Exception('The user can not create an account');
        }
    }
}
