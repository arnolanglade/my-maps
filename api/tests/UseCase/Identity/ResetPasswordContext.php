<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Identity;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordTokenGenerated;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;
use MyMaps\Domain\Identity\Command\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword\AskForNewPassword;
use MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword\ResetMyPassword;
use MyMaps\Domain\Identity\Command\Account\Username;
use MyMaps\Domain\Identity\Command\Notification\AskForNewPasswordNotification;
use MyMaps\Domain\Identity\Command\Notification\SendNotification;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\MessageValidationContext;

class ResetPasswordContext implements Context
{
    private CommandBus $commandBus;
    private Accounts $accounts;
    private SendNotification $sendNotification;
    private HttpClient $httpClient;
    private MessageValidationContext $validator;

    public function __construct(
        CommandBus $commandBus,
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
     * @When Pepito asks for a new password with his email
     */
    public function pepitoWantsToResetHisPasswordWithTheEmail()
    {
        $this->httpClient->post(
            'ask_for_new_password',
            [],
            [
                'email' => 'pepito@gmail.com',
            ]
        );
    }

    /**
     * @When Pepito resets his password
     */
    public function pepitoChangesHisPassword()
    {
        $this->httpClient->post(
            'reset_password',
            [],
            [
                'password' => 'newPassword1',
                'secondPassword' => 'newPassword1',
                'token' => 'c3f2783b-607b-4a21-aed3-c92104ea0b83',
            ]
        );
    }

    /**
     * @When Pepito tries to reset his password
     */
    public function pepitoTryToChangesHisPassword()
    {
        $this->validator->validateMessage(new ResetMyPassword('newPassword1', 'newPassword1', 'c3f2783b-607b-4a21-aed3-c92104ea0b83'));
    }

    /**
     * @Then A renewal password token is generated
     */
    public function aRenewalPasswordTokenIsGenerated()
    {
        $account = $this->accounts->getByUsername(new Username('Pepito'));
        if (!$account->hasRenewalPasswordToken()) {
            throw new \Exception('The token is not generated');
        }
    }

    /**
     * @When Pepito asks for a new password with wrong email
     */
    public function pepitoTriesToResetHisPasswordWithWrongEmail()
    {
        $this->httpClient->post(
            'ask_for_new_password',
            [],
            [
                'email' => 'wrongPepito@gmail.com',
            ]
        );
    }

    /**
     * @Then A renewal password token is not generated
     */
    public function aRenewalPasswordTokenIsNotGenerated()
    {
        $account = $this->accounts->getByUsername(new Username('Pepito'));
        if ($account->hasRenewalPasswordToken()) {
            throw new \Exception('The token is generated');
        }
    }

    /**
     * @Then notification with the reset password url is sent to Pepito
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
     * @When Pepito tries to ask for a new password with a invalid email
     */
    public function pepitoTriesToAskForANewPasswordWithAInvalidEmail()
    {
        $this->validator->validateMessage(
            new AskForNewPassword('pepitogmail.com', 'c3f2783b-607b-4a21-aed3-c92104ea0b83')
        );
    }

    /**
     * @When Pepito tries to reset his password with an account with a invalid password
     */
    public function pepitoTriesToResetHisPasswordWithAnAccountWithAInvalidPassword()
    {
        $this->validator->validateMessage(new ResetMyPassword('newpassword1', 'newpassword1', 'c3f2783b-607b-4a21-aed3-c92104ea0b83'));
    }

    /**
     * @When Pepito tries to reset his password with two different passwords
     */
    public function pepitoTriesToResetHisPasswordWithTwoDifferentPasswords()
    {
        $this->validator->validateMessage(new ResetMyPassword('newPassword1', 'notheNewPassword1', 'c3f2783b-607b-4a21-aed3-c92104ea0b83'));
    }
}
