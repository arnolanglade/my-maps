<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Domain\Cartography\Query\Map\Map;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use PhpSpec\ObjectBehavior;

class MapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'Bons plans sur Nantes',
            []
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(Map::class);
    }

    function it is a read model()
    {
        $this->shouldImplement(ReadModel::class);
    }

    function it creates a map from state()
    {
        $map = $this::fromState([
            'mapId' => 'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'name' => 'Bons plans sur Nantes',
            'markers' => '[]',
        ]);

        $map->hasSameState(
            new Map(
                'e9a01a8a-9d40-476e-a946-06b159cd484a',
                'Bons plans sur Nantes',
                []
            )
        );
    }

    function it raises an error if the given state do not has expected keys()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromState', [[
            'mapId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
        ]]);
    }

    function it checks if another map has the same state()
    {
        $this->hasSameState(new Map('e9a01a8a-9d40-476e-a946-06b159cd484a', 'Bons plans sur Nantes', []))
            ->shouldReturn(true);
        $this->hasSameState(new Map('e9a01a8a-9d40-476e-a946-06b159cd484a', 'Nantes', []))
            ->shouldReturn(false);
    }

    function it turns a map into an normalized array()
    {
        $this->normalize()->shouldReturn([
            'mapId' => 'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'name' => 'Bons plans sur Nantes',
            'markers' => [],
        ]);
    }
}
