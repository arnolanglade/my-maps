<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\CartographerAllowedToEditMap;
use MyMaps\Domain\Cartography\Command\Map\Description;
use MyMaps\Domain\Cartography\Command\Map\MapCreated;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\MapName;
use PhpSpec\ObjectBehavior;

class MapCreatedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
            new MapName('new map'),
            new Description('description map'),
            new CartographerAllowedToEditMap(['Pepito'])
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapCreated::class);
    }
}
