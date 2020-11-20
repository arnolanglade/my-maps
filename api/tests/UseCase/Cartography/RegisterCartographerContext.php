<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Cartographer\UseCase\RegisterCartographer;
use MyMaps\Domain\Identity\Write\Account\Username;
use MyMaps\Domain\Identity\Write\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Libraries\MessageBus\MessageBus;

class RegisterCartographerContext implements Context
{
    private MessageBus $commandBus;
    private Cartographers $cartographers;

    public function __construct(
        MessageBus $commandBus,
        Cartographers $cartographers
    ) {
        $this->commandBus = $commandBus;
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
}
