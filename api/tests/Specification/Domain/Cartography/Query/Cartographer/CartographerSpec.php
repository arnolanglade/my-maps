<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Domain\Cartography\Query\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Query\Cartographer\Profile;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use PhpSpec\ObjectBehavior;

class CartographerSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('Pepito');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Cartographer::class);
    }

    function it is a read model()
    {
        $this->shouldImplement(ReadModel::class);
    }

    function it creates a profile from state()
    {
        $map = $this::fromState([
            'username' => 'Pepito',
        ]);

        $map->hasSameState(
            new Cartographer('Pepito')
        );
    }

    function it turns a profile into an normalized array()
    {
        $this->normalize()->shouldReturn([
            'username' => 'Pepito',
        ]);
    }

    function it checks if another cartographer has the same state()
    {
        $this->hasSameState(new Cartographer('Pepito'))
            ->shouldReturn(true);
        $this->hasSameState(new Cartographer('Pepita'))
            ->shouldReturn(false);
    }
}
