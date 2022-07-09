<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Identity;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Identity\Command\Account\Account;
use MyMaps\Domain\Identity\Command\Account\AccountId;
use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\Password;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Command\Account\Role;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;
use MyMaps\Domain\Identity\Command\UseCase\Account\GrantRole\GrantRole;
use MyMaps\Domain\Identity\Command\UseCase\Account\ResetPassword\AskForNewPassword;
use MyMaps\Domain\Identity\Command\UseCase\Account\ResetPassword\ResetMyPassword;
use MyMaps\Domain\Identity\Command\Account\Username;
use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\UseCase\Account\Creation\CreateAnAccount;
use MyMaps\Domain\Identity\Command\Notification\AccountCreatedNotification;
use MyMaps\Domain\Identity\Command\Notification\AskForNewPasswordNotification;
use MyMaps\Domain\Identity\Command\Notification\SendNotification;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\MessageValidationContext;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\Response;
use Webmozart\Assert\Assert;

class AccountContext implements Context
{
    private Response $response;

    public function __construct(
        private CommandBus $commandBus,
        private Accounts $accounts,
        private MessageValidationContext $validator,
        private SendNotification $sendNotification,
        private HttpClient $httpClient
    ) {
    }

    /**
     * @Given Pepito has already an account with the username pepito
     * @When Pepito create an account with valid data
     */
    public function anUserWithoutAnAccountCreatesAnAccount(): void
    {
        $this->httpClient->post(
            'create_an_account',
            [],
            [
                'accountId' => 'df0a103f-69c1-4753-89e1-503af0a12894',
                'username' => 'Pepito',
                'email' => 'pepito@gmail.com',
                'password' => 'Password1',
                'secondPassword' => 'Password1'
            ]
        );
    }

    /**
     * @When Pepito tries to create an account with two different passwords
     */
    public function PepitoTriesToCreatesAnAccountWithAValidEmailAndTwoDifferentPasswords(): void
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'Pepito',
                'laure@gmail.com',
                'Password1',
                'Wrongpassword1'
            )
        );
    }

    /**
     * @When Pepito tries to create an account with a invalid email
     */
    public function PepitoTriesToCreatesAnAccountWithAInvalidEmailAndValidPasswords()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'Pepito',
                'wrongEmail',
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @When Pepito tries to create an account with a invalid username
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
     * @When Pepito tries to create an account with a invalid password
     */
    public function PepitoTriesToCreatesAnAccountWithAInvalidPassword()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'Pepito',
                'laure@gmail.com',
                'password',
                'password'
            )
        );
    }

    /**
     * @When Pepito tries to create another account with the same username
     */
    public function PepitoTriesToCreatesAnotherAccountWithTheSameEmail()
    {
        $this->validator->validateMessage(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'Pepito',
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
        $account = $this->accounts->getByUsername(new Username('Pepito'));
        $expectedAccount = Account::create(
            'df0a103f-69c1-4753-89e1-503af0a12894',
            'Pepito',
            'pepito@gmail.com',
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
        if (!$this->sendNotification->isSentTo(AccountCreatedNotification::class,'pepito@gmail.com')) {
            throw new \Exception('The notification has not been sent');
        }
    }


    /**
     * @When Pepito wants to log in with valid credentials
     */
    public function pepitoWantsToLogInWithValidCredentials()
    {
        $this->response = $this->httpClient->post(
            route: 'login',
            body: [
                'username' => 'Pepito',
                'password' => 'Password1',
            ]
        );
    }

    /**
     * @Then Pepito is successfully log in
     */
    public function pepitoIsSuccessfullyLogin()
    {
        Assert::eq($this->response->getStatusCode(), 200);
    }

    /**
     * @When Pepito wants to log in with wrong credentials
     */
    public function pepitoWantsToLogInWithWrongCredentials()
    {
        $this->response = $this->httpClient->post(
            route: 'login',
            body: [
                'username' => 'Petito',
                'password' => 'wrongPassword',
            ]
        );
    }

    /**
     * @Then Pepito cannot log in
     */
    public function pepitoCanLogin()
    {
        Assert::eq($this->response->getStatusCode(), 401);
    }

    /**
     * @Given Pepito is authenticated
     */
    public function pepitoIsAuthenticated()
    {
        $this->httpClient->setCredential('Petito', 'Password1');
    }

    /**
     * @When Pepito logs out
     */
    public function pepitoLogsOut()
    {
        $this->httpClient->post(
            'logout',
        );
    }

    /**
     * @Then Pepito cannot access the application
     */
    public function pepitoCannotAccessMyMaps()
    {
        $response = $this->httpClient->post(
            'test_authentification',
        );

        if (Response::HTTP_UNAUTHORIZED !== $response->getStatusCode()) {
            throw new \Exception('Pepito access the application');
        }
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
        $this->commandBus->handle( new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                'Pepito',
                'pepito@gmail.com',
                'Password1',
                'Password1'
        ));

        $this->commandBus->handle(new AskForNewPassword(
            'pepito@gmail.com',
            'c3f2783b-607b-4a21-aed3-c92104ea0b83'
        ));
    }

    /**
     * @When Pepito asks for a new password with his email
     */
    public function pepitoWantsToResetHisPasswordWithTheEmail()
    {
        $this->httpClient->post(
            route: 'ask_for_new_password',
            body: [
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
            route: 'reset_password',
            body: [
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
            route: 'ask_for_new_password',
            body: [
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

            throw new \Exception('The account still has a token');
        } catch (UnknownAccount) {
        }
    }

    /**
     * @Then Pepito can log in with his new password
     */
    public function pepitoCanLogInWithHisNewPassword()
    {
        $response = $this->httpClient->post(
            route:'login',
            body: [
                'username' => 'Pepito',
                'password' => 'newPassword1',
            ],
        );

        Assert::eq($response->getStatusCode(), 200);
    }

    /**
     * @When Pepito tries to ask for a new password with a invalid email
     */
    public function pepitoTriesToAskForANewPasswordWithAInvalidEmail()
    {
        $this->validator->validateMessage(new AskForNewPassword(
            'pepitogmail.com',
            'c3f2783b-607b-4a21-aed3-c92104ea0b83'
        ));
    }

    /**
     * @When Pepito tries to reset his password with an account with a invalid password
     */
    public function pepitoTriesToResetHisPasswordWithAnAccountWithAInvalidPassword()
    {
        $this->validator->validateMessage(new ResetMyPassword(
            'newpassword1',
            'newpassword1',
            'c3f2783b-607b-4a21-aed3-c92104ea0b83'
        ));
    }

    /**
     * @When Pepito tries to reset his password with two different passwords
     */
    public function pepitoTriesToResetHisPasswordWithTwoDifferentPasswords()
    {
        $this->validator->validateMessage(new ResetMyPassword(
            'newPassword1',
            'notheNewPassword1',
            'c3f2783b-607b-4a21-aed3-c92104ea0b83'
        ));
    }

    /**
     * @Given an administrator account :username
     */
    public function anAdministratorAccount($username)
    {
        $account = new Account(
            new AccountId(Uuid::uuid4()->toString()),
            new Username($username),
            new Email('email@gmail.com'),
            Password::fromString('Password1'),
            Role::admin(),
        );

        $this->accounts->add($account);
    }

    /**
     * @Given a user account :username
     */
    public function aUserAccount($username)
    {
        $this->commandBus->handle(
            new CreateAnAccount(
                Uuid::uuid4()->toString(),
                $username,
                'email@gmail.com',
                'Password1',
                'Password1'
            )
        );
    }
    /**
     * @Given the following user accounts :usernames
     */
    public function followingUserAccount($usernames)
    {
        foreach ($usernames as $username) {
            $this->commandBus->handle(
                new CreateAnAccount(
                    Uuid::uuid4()->toString(),
                    $username,
                    'email@gmail.com',
                    'Password1',
                    'Password1'
                )
            );
        }
    }

    /**
     * @When :administrator grants :user to admin role
     */
    public function grantsToAdminRole($administrator, $user)
    {
        $this->commandBus->handle(
            new GrantRole(
                $administrator,
                $user,
                'ROLE_ADMIN',
            )
        );
    }

    /**
     * @When :administrator tries to grant :user to admin role
     */
    public function triesToGrantToAdminRole($administrator, $user)
    {
        $this->validator->validateMessage(
            new GrantRole(
                $administrator,
                $user,
                'ROLE_ADMIN',
            )
        );
    }

    /**
     * @Then :username is an admin
     */
    public function pepitosIsAnAdmin($username)
    {
        $account = $this->accounts->getByUsername(new Username($username));
        Assert::eq($account->toUser()->getRoles(), ['ROLE_ADMIN'], 'The user should be granted to admin role');
    }

    /**
     * @Then :username is an premium user
     */
    public function pepitosIsAPremiumUSer($username)
    {
        $account = $this->accounts->getByUsername(new Username($username));
        Assert::eq($account->toUser()->getRoles(), ['ROLE_PREMIUM_USER'], 'The user should be granted to premium role');
    }

    /**
     * @When :administrator tries to grant :user to unknown role
     */
    public function grantsToUnknownRole($administrator, $user)
    {
        $this->validator->validateMessage(
            new GrantRole(
                $administrator,
                $user,
                'WRONG_ROLE',
            )
        );
    }

    /**
     * @Transform :usernames
     */
    public function castUsernamesToArray(string $usernames)
    {
        if ('' === $usernames) {
            return [];
        }

        return \array_map('trim', \explode(',', $usernames));
    }
}
