<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\Email;
use MyMaps\Domain\Cartography\Command\Cartographer\Role;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Query\Cartographer\Profile;
use MyMaps\Domain\Cartography\Query\Cartographer\UseCase\AskForAllCartographers;
use MyMaps\Domain\Cartography\Query\Cartographer\UseCase\OpenProfile;
use MyMaps\Domain\Identity\Command\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Tests\UseCase\AssertReadModelSet;

class CartographerContext implements Context
{
    use AssertReadModelSet;

    private CommandBus $commandBus;
    private Cartographers $cartographers;
    private QueryBus $queryBus;
    private ReadModel $profile;
    private array $cartographerSearchResult;

    public function __construct(
        CommandBus $commandBus,
        QueryBus $queryBus,
        Cartographers $cartographers
    ) {
        $this->commandBus = $commandBus;
        $this->queryBus = $queryBus;
        $this->cartographers = $cartographers;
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
        $this->profile = $this->queryBus->handle(new OpenProfile($username));
    }

    /**
     * @Then :username gets his profile information
     */
    public function pepitoGetsHisProfileInformation($username)
    {
        if (!$this->profile->hasSameState(new Profile($username, "$username@gmail.com", false))) {
            throw new \Exception('Cartographer cannot get his profile');
        }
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
                Role::cartographer()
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
                    Role::administrator()
                )
            );
        }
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
     * @When :username ask for all cartographers
     */
    public function pepitoSearchesForACartographerCalled($username)
    {
        $this->cartographerSearchResult = $this->queryBus->handle(new AskForAllCartographers($username))->normalize();
    }

    /**
     * @Then Pepito gets the cartographers :cartographers
     */
    public function pepitoGetsCartographer($cartographers)
    {
        $this->assertReadModelSetContainsElement(
            'username',
            $this->cartographerSearchResult,
            $cartographers
        );
    }
}
