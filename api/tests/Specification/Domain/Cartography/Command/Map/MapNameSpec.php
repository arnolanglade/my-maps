<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\MapName;
use PhpSpec\ObjectBehavior;

class MapNameSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('Bons plan sur Nantes');
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapName::class);
    }

    function it raise an error if the name is empty()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['']);
    }

    function it turns the name into a string()
    {
        $this->__toString()->shouldReturn('Bons plan sur Nantes');
    }
}
