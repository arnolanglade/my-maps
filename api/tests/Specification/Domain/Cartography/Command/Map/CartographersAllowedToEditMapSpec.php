<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\CartographersAllowedToEditMap;
use PhpSpec\ObjectBehavior;

class CartographersAllowedToEditMapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(['Pepito', 'arn0']);
    }

    function it is initializable()
    {
        $this->shouldHaveType(CartographersAllowedToEditMap::class);
    }

    function it creates cartographers allowed to edit map from the state()
    {
        $this::fromState('["Arnaud","Laure"]')->shouldBeLike(new CartographersAllowedToEditMap(['Arnaud','Laure']));
    }

    function it checks cartographer allowed to edit map contains a a cartographer()
    {
        $this->contains(new Username('Pepito'))->shouldReturn(true);
        $this->contains(new Username('Arnaud'))->shouldReturn(false);
    }

    function it turns cartographer into its state format()
    {
        $this->toState()->shouldReturn(['Pepito','arn0']);
    }
}
