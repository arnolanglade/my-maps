<?php

namespace Specification\MyMaps\Domain\Cartography\Map;

use MyMaps\Domain\Cartography\Map\MapCreated;
use MyMaps\Domain\Cartography\Map\MapId;
use MyMaps\Domain\Cartography\Map\MapName;
use PhpSpec\ObjectBehavior;

class MapCreatedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
            new MapName('Bons plans sur Nantes')
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapCreated::class);
    }
}
