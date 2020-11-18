<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Identity;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Write\Account\UnknownAccount;
use MyMaps\Domain\Identity\Write\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword\AskForNewPassword;
use MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword\ResetPassword;
use MyMaps\Domain\Identity\Write\Account\Username;
use MyMaps\Domain\Identity\Write\Notification\AskForNewPasswordNotification;
use MyMaps\Domain\Identity\Write\Notification\SendNotification;
use MyMaps\Infrastructure\Application\Exception\InvalidFormException;
use MyMaps\Libraries\MessageBus\MessageBus;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\MessageValidationContext;

class ResetPasswordContext implements Context
{
    private MessageBus $commandBus;
    private Accounts $accounts;
    private SendNotification $sendNotification;
    private HttpClient $httpClient;
    private MessageValidationContext $validator;

    public function __construct(
        MessageBus $commandBus,
        Accounts $accounts,
        SendNotification $sendNotification,
        HttpClient $httpClient,
        MessageValidationContext $validator
    ) {
        $this->commandBus = $commandBus;
        $this->accounts = $accounts;
        $this->sendNotification = $sendNotification;
        $this->httpClient = $httpClient;
        $this->validator = $validator;
    }


    /**
     * @Given Pepito has an account without any renewal password token
     * @Given Pepito has an account
     */
    public function pepitoHasAnAccountWithTheEmail()
    {
        $this->commandBus->handle(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'Pepito',
                'pepito@gmail.com',
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @Given Pepito has an account with renewal password token
     */
    public function pepitoHasAnAccountWithRenewalPasswordToken()
    {
        $this->commandBus->handle(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'Pepito',
                'pepito@gmail.com',
                'Password1',
                'Password1'
            )
        );

        $this->commandBus->handle(new AskForNewPassword('pepito@gmail.com', 'c3f2783b-607b-4a21-aed3-c92104ea0b83'));
    }

    /**
     * @When Pepito wants to reset his password with his email
     */
    public function pepitoWantsToResetHisPasswordWithTheEmail()
    {
        $this->commandBus->handle(
            new AskForNewPassword('pepito@gmail.com', 'c3f2783b-607b-4a21-aed3-c92104ea0b83')
        );
    }

    /**
     * @When Pepito resets his password
     */
    public function pepitoChangesHisPassword()
    {
        $this->commandBus->handle(new ResetPassword('newPassword1', 'c3f2783b-607b-4a21-aed3-c92104ea0b83'));
    }

    /**
     * @When Pepito try to reset his password
     */
    public function pepitoTryToChangesHisPassword()
    {
        $this->validator->validateMessage(new ResetPassword('newPassword1', 'c3f2783b-607b-4a21-aed3-c92104ea0b83'));
    }

    /**
     * @Then A renewal password token is generated
     */
    public function aRenewalPasswordTokenIsGenerated()
    {
        $this->accounts->getByToken(new RenewalPasswordToken('c3f2783b-607b-4a21-aed3-c92104ea0b83'));
    }

    /**
     * @When Pepito wants to reset his password with wrong email
     */
    public function pepitoWantsToResetHisPasswordWithWrongEmail()
    {
        $this->commandBus->handle(
            new AskForNewPassword('wrongPepito@gmail.com', 'c3f2783b-607b-4a21-aed3-c92104ea0b83')
        );
    }

    /**
     * @Then A renewal password token is not generated
     */
    public function aRenewalPasswordTokenIsNotGenerated()
    {
        try {
            $this->accounts->getByToken(new RenewalPasswordToken('c3f2783b-607b-4a21-aed3-c92104ea0b83'));

            throw new \Exception();
        } catch (UnknownAccount $exception) {
        }
    }

    /**
     * @Then A notification is sent to Pepito
     */
    public function aNotificationIsSentToPepito()
    {
        if (!$this->sendNotification->isSentTo(AskForNewPasswordNotification::class,'pepito@gmail.com')) {
            throw new \Exception('The notification has not been sent');
        }
    }

    /**
     * @Then Pepito's account has not more a renewal password token
     */
    public function pepitosAccountHasNotMoreARenewalPasswordToken()
    {
        try {
            $this->accounts->getByToken(new RenewalPasswordToken('c3f2783b-607b-4a21-aed3-c92104ea0b83'));

            throw new \Exception();
        } catch (UnknownAccount $exception) {
        }
    }

    /**
     * @Then Pepito can log in with his new password
     */
    public function pepitoCanLogInWithHisNewPassword()
    {
        $this->httpClient->post(
            'login',
            [
                'username' => 'pepito@gmail.com',
                'password' => 'newPassword1',
            ],
            []
        );
    }

    /**
     * @When Pepito wants to ask for a new password with a invalid email
     */
    public function pepitoWantsToAskForANewPasswordWithAInvalidEmail()
    {
        $this->validator->validateMessage(
            new AskForNewPassword('pepitogmail.com', 'c3f2783b-607b-4a21-aed3-c92104ea0b83')
        );
    }

    /**        $this->commandBus->handle(
            new AskForNewPassword('pepito@gmail.com', 'c3f2783b-607b-4a21-aed3-c92104ea0b83')
        );
     * @When Pepito wants to reset his password with an account with a invalid password
     */
    public function pepitoWantsToResetHisPasswordWithAnAccountWithAInvalidPassword()
    {
        $this->validator->validateMessage(new ResetPassword('newPassword1', 'c3f2783b-607b-4a21-aed3-c92104ea0b83'));
    }

    /**
     * @When Pepito wants to reset his password with two different passwords
     */
    public function pepitoWantsToResetHisPasswordWithTwoDifferentPasswords()
    {
        $this->validator->validateMessage(new ResetPassword('newPassword1', 'c3f2783b-607b-4a21-aed3-c92104ea0b83'));
    }
}
