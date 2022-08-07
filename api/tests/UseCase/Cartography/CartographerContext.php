<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\Email;
use MyMaps\Domain\Cartography\Command\Cartographer\IsPremium;
use MyMaps\Domain\Cartography\Command\Cartographer\IsAdmin;
use MyMaps\Domain\Cartography\Command\UseCase\Cartographer\ToggleCartographerPremiumStatus;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Identity\Command\UseCase\Account\Creation\CreateAnAccount;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\AssertReadModelSet;
use MyMaps\Tests\UseCase\MessageValidationContext;
use Symfony\Component\HttpFoundation\Response;
use Webmozart\Assert\Assert;

class CartographerContext implements Context
{
    use AssertReadModelSet;
    private array $cartographerSearchResult;
    private Response $response;

    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        private Cartographers $cartographers,
        private HttpClient $httpClient,
        private MessageValidationContext $validator,
    ) {
    }

    /**
     * @Given :username has created an account
     */
    public function petitoHasCreatedAnAccount($username)
    {
        $this->commandBus->handle(
            new CreateAnAccount(
                'df0a103f-69c1-4753-89e1-503af0a12894',
                $username,
                'pepito@gmail.com',
                'Password1',
                'Password1'
            )
        );
    }

    /**
     * @Then :username is registered as cartographer
     */
    public function pepitoIsRegisteredAsCartographer($username)
    {
        $this->cartographers->get(new Username($username));
    }

    /**
     * @When :username opens his profile
     */
    public function petitoOpensHisProfile($username)
    {
        $this->response = $this->httpClient->login($username)->get('open_profile');
    }

    /**
     * @Then :username gets his profile information
     */
    public function pepitoGetsHisProfileInformation($username)
    {
        Assert::eq(
            $this->response->getStatusCode(),
            200
        );

        Assert::eq(
            $this->response->getContent(),
            <<<JSON
            {"username":"$username","email":"$username@gmail.com","isAdmin":false,"isPremium":false}
            JSON
        );
    }

    /**
     * @Given the following cartographers :cartographers
     * @Given the following cartographer :cartographers
     * @Given a cartographer :cartographers
     */
    public function theFollowingCartographers($cartographers)
    {
        foreach ($cartographers as $cartographer) {
            $this->cartographers->add(new Cartographer(
                new Username($cartographer),
                new Email("$cartographer@gmail.com"),
                IsPremium::no(),
                IsAdmin::no(),
            ));
        }
    }

    /**
     * @Given a premium cartographer :cartographers
     * @Given the following premium cartographers :cartographers
     */
    public function theFollowingPremiumCartographers($cartographers)
    {
        foreach ($cartographers as $cartographer) {
            $this->cartographers->add(new Cartographer(
                new Username($cartographer),
                new Email("$cartographer@gmail.com"),
                IsPremium::yes(),
                IsAdmin::no(),
            ));
        }
    }

    /**
     * @Given an administrator :cartographers
     * @Given the following administrators :cartographers
     */
    public function anAdministrator($cartographers)
    {
        foreach ($cartographers as $cartographer) {
            $this->cartographers->add(
                new Cartographer(
                    new Username($cartographer),
                    new Email("$cartographer@email.com"),
                    IsPremium::no(),
                    IsAdmin::yes()
                )
            );
        }
    }

    /**
     * @When :username asks for all cartographers
     */
    public function pepitoSearchesForACartographerCalled($username)
    {
        $this->response = $this->httpClient->login($username)->get('ask_for_all_cartographers');
    }

    /**
     * @Then Pepito gets the cartographers :cartographers
     */
    public function pepitoGetsCartographer($cartographers)
    {
        $this->assertResponseContainsElement(
            'username',
            \json_decode($this->response->getContent(), true),
            $cartographers
        );
    }

    /**
     * @Transform :cartographers
     * @Transform :cartographersAllowedToEditMap
     */
    public function castCartographerListToArray(string $listOfCartographers)
    {
        if ('' === $listOfCartographers) {
            return [];
        }

        return \array_map('trim', \explode(',', $listOfCartographers));
    }

    /**
     * @When :username gets all registered cartographers
     */
    public function pepitoGetsAllRegisteredCartographers($username)
    {
        $this->response = $this->httpClient
            ->login($username, ['ROLE_ADMIN'])
            ->get('get_all_cartographers_data_grid_rows');
    }

    /**
     * @Then Pepito does not get any cartographers
     */
    public function pepitoDoesNotGetAnyCartographers()
    {
        Assert::eq(
            $this->response->getContent(),
            '[]'
        );
    }

    /**
     * @When :administrator grants :cartographer to premium cartographer
     */
    public function arnGrantPepitoToPremiumCartographer($administrator, $cartographer)
    {
        $this->response = $this->httpClient
            ->login($administrator, ['ROLE_ADMIN'])
            ->post(
                route: 'toggle_cartographer_premium_status',
                body: [
                    'administrator' => $administrator,
                    'cartographer' => $cartographer,
                    'isPremium' => true,
                ]
            );
    }

    /**
     * @Then :username is a premium cartographer
     */
    public function pepitoIsAPremiumCartographer($username)
    {
        Assert::eq($this->response->getStatusCode(), 200);

        $cartographer = $this->cartographers->get(new Username($username));

        Assert::true($cartographer->isPremium());
    }

    /**
     * @When :administrator tries to grant :cartographer to premium cartographer
     */
    public function laureTriesToGrantPepitoToPremiumCartographer($administrator, $cartographer)
    {
        $this->validator->validateMessage(new ToggleCartographerPremiumStatus(
            $administrator,
            $cartographer,
            true,
        ));
    }
}
