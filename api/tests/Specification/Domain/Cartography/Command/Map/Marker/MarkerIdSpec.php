<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use PhpSpec\ObjectBehavior;

class MarkerIdSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('poi.478736156');
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerId::class);
    }

    function it checks a marker identifier equals another()
    {
        $this->equals(new MarkerId('poi.478736156'))->shouldReturn(true);
        $this->equals(new MarkerId('poi.564321354'))->shouldReturn(false);
    }

    function it turns marker id into a string()
    {
        $this->__toString()->shouldReturn('poi.478736156');
    }
}
