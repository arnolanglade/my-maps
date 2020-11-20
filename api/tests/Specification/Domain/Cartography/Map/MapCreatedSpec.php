<?php

namespace Specification\MyMaps\Domain\Cartography\Map;

use MyMaps\Domain\Cartography\Map\MapCreated;
use PhpSpec\ObjectBehavior;

class MapCreatedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('e9a01a8a-9d40-476e-a946-06b159cd484a', 'Bons plans sur Nantes');
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapCreated::class);
    }
}
