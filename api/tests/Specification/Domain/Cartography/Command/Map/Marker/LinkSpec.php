<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\Link;
use PhpSpec\ObjectBehavior;

class LinkSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('http://url.com');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Link::class);
    }

    function it turns a link into a string()
    {
        $this->__toString()->shouldReturn('http://url.com');
    }
}
