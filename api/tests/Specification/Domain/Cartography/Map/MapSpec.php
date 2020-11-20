<?php

namespace Specification\MyMaps\Domain\Cartography\Map;

use MyMaps\Domain\Cartography\Map\Map;
use MyMaps\Domain\Cartography\Map\MapCreated;
use PhpSpec\ObjectBehavior;

class MapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('e9a01a8a-9d40-476e-a946-06b159cd484a', 'Bons plans sur Nantes');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Map::class);
    }

    function it creates a map()
    {
        $account = $this::create('e9a01a8a-9d40-476e-a946-06b159cd484a', 'Bons plans sur Nantes');

        $account->hasSameState(Map::create('e9a01a8a-9d40-476e-a946-06b159cd484a', 'Bons plans sur Nantes'))->shouldReturn(true);
        $account->hasRecordedEvent(MapCreated::class)->shouldReturn(true);
    }

    function it checks if another account has the same state()
    {
        $this->hasSameState(Map::create('e9a01a8a-9d40-476e-a946-06b159cd484a', 'Bons plans sur Nantes'))->shouldReturn(true);
        $this->hasSameState(Map::create('e9a01a8a-9d40-476e-a946-06b159cd484a', 'Nantes'))->shouldReturn(false);
    }
}
