<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Map\MapId;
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
        $this->validator->validateMessage(new CreateMap('', 'e9a01a8a-9d40-476e-a946-06b159cd484a'));
    }

    /**
     * @When Pepito wants to create a map :mapName
     */
    public function pepitoWantsToCreateAMap($mapName)
    {
        $this->commandBus->handle(new CreateMap($mapName, 'e9a01a8a-9d40-476e-a946-06b159cd484a'));
    }

    /**
     * @Then The map is created
     */
    public function pepitoCanEditTheMap()
    {
        $this->maps->get(new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'));
    }
}
