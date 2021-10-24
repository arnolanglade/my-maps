<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Domain\Cartography\Query\Cartographer\CartographerDataGridRow;
use PhpSpec\ObjectBehavior;

class CartographerDataGridRowSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('Pepito', true, false);
    }

    function it is initializable()
    {
        $this->shouldHaveType(CartographerDataGridRow::class);
    }

    function it creates a profile from state()
    {
        $map = $this::fromState([
            'username' => 'Pepito',
            'isAdmin' => false,
            'isPremium' => true,
        ]);

        $map->hasSameState(
            new CartographerDataGridRow('Pepito', false, true)
        );
    }

    function it turns a profile into an normalized array()
    {
        $this->normalize()->shouldReturn([
            'id' => 'Pepito',
            'username' => 'Pepito',
            'isAdmin' => true,
            'isPremium' => false,
        ]);
    }

    function it checks if another cartographer datagrid row has the same state()
    {
        $this->hasSameState(new CartographerDataGridRow('Pepito', true, false))
            ->shouldReturn(true);

        $this->hasSameState(new CartographerDataGridRow('Pepita', false, true))
            ->shouldReturn(false);
    }
}
