<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Asset;

use MyMaps\Domain\Cartography\Command\Map\Asset\Content;
use PhpSpec\ObjectBehavior;

class ContentSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('content');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Content::class);
    }

    function it is stringable()
    {
        $this->__toString()->shouldReturn('content');
    }
}
