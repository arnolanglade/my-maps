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
use MyMaps\Domain\Cartography\Query\Cartographer\Profile\Profile;
use MyMaps\Domain\Cartography\Query\Profile\UseCase\OpenProfile;
use MyMaps\Domain\Identity\Command\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

class RegisterCartographerContext implements Context
{
    private CommandBus $commandBus;
    private Cartographers $cartographers;
    private QueryBus $queryBus;
    private ReadModel $profile;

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
     * @Given Petito has created an account
     */
    public function petitoHasCreatedAnAccount()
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
     * @Then Pepito is registered as cartographer
     */
    public function pepitoIsRegisteredAsCartographer()
    {
        $this->cartographers->get(new Username('Pepito'));
    }

    /**
     * @Given Petito is registered as cartographer
     */
    public function petitoIsRegisteredAsCartographer()
    {
        $this->cartographers->add(new Cartographer(
            new Username('Pepito'),
            new Email("pepito@gmail.com"),
            Role::cartographer()
        ));
    }

    /**
     * @When Petito opens his profile
     */
    public function petitoOpensHisProfile()
    {
        $this->profile = $this->queryBus->handle(new OpenProfile('Pepito'));
    }

    /**
     * @Then Pepito gets his profile information
     */
    public function pepitoGetsHisProfileInformation()
    {
        if (!$this->profile->hasSameState(new Profile('Pepito', 'pepito@gmail.com'))) {
            throw new \Exception('Cartographer cannot get his profile');
        }
    }

    /**
     * @Given the following cartographers :cartographers
     * @Given the following cartographer :cartographers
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
     * @Transform :cartographers
     */
    public function castCartographerListToArray(string $listOfCartographers)
    {
        if ('' === $listOfCartographers) {
            return [];
        }

        return \array_map('trim', \explode(',', $listOfCartographers));
    }
}
