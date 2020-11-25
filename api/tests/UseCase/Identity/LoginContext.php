<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Identity;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Identity\Command\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Tests\HttpClient;
use Symfony\Component\HttpFoundation\Response;
use Webmozart\Assert\Assert;

class LoginContext implements Context
{
    private HttpClient $httpClient;
    private CommandBus $commandBus;
    private Response $response;

    public function __construct(HttpClient $httpClient, CommandBus $commandBus)
    {
        $this->httpClient = $httpClient;
        $this->commandBus = $commandBus;
    }

    /**
     * @Given Pepito has an account on My Maps
     */
    public function pepitoHasAnAccountOnSharedCatalogs()
    {
        $this->commandBus->handle(
            new CreateAnAccount(
                '6aa0f792-7ccd-4727-a567-3f49e71ced63',
                'Petito',
                'pepito@akeneo.com',
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @When Pepito wants to log in with valid credentials
     */
    public function pepitoWantsToLogInWithValidCredentials()
    {
        $this->response = $this->httpClient->post(
            'login',
            [],
            [
                'username' => 'Petito',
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
            'login',
            [],
            [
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
        $this->httpClient->authenticate('Petito', 'Password1');
    }

    /**
     * @When Pepito logs out
     */
    public function pepitoLogsOut()
    {
        $this->httpClient->post(
            'logout',
            [],
            []
        );
    }

    /**
     * @Then Pepito cannot access My Maps
     */
    public function pepitoCannotAccessMyMaps()
    {
        $response = $this->httpClient->post(
            'test_authentification',
            [],
            []
        );

        if (Response::HTTP_UNAUTHORIZED !== $response->getStatusCode()) {
            throw new \Exception('Pepito access the application');
        }
    }
}
