<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Description;
use PhpSpec\ObjectBehavior;

class DescriptionSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('Map description');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Description::class);
    }

    function it turns the description into a string()
    {
        $this->__toString()->shouldReturn('Map description');
    }
}
