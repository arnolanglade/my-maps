<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Map\Maps;
use MyMaps\Domain\Cartography\Map\UseCase\CreateMap;
use MyMaps\Libraries\MessageBus\MessageBus;
use MyMaps\Tests\UseCase\MessageValidationContext;

class MapEditionContext implements Context
{
    private MessageBus $commandBus;
    private MessageValidationContext $validator;
    private Maps $maps;

    public function __construct(
        MessageBus $commandBus,
        MessageValidationContext $validator,
        Maps $maps
    ) {
        $this->commandBus = $commandBus;
        $this->validator = $validator;
        $this->maps = $maps;
    }

    /**
     * @When Pepito wants to create a map with an empty name
     */
    public function pepitoWantsToCreateAMapWithAnEmptyName()
    {
        $this->validator->validateMessage(new CreateMap(''));
    }

    /**
     * @When Pepito wants to create a map :mapName
     */
    public function pepitoWantsToCreateAMap($mapName)
    {
        $this->commandBus->handle(new CreateMap($mapName));
    }

    /**
     * @Then Pepito can edit the map :mapName
     */
    public function pepitoCanEditTheMap($mapName)
    {
        $this->maps->get($mapName);
    }
}
