<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerDescription;
use PhpSpec\ObjectBehavior;

class MarkerDescriptionSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('description');
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerDescription::class);
    }

    function it turns a description into a string()
    {
        $this->__toString()->shouldReturn('description');
    }
}
