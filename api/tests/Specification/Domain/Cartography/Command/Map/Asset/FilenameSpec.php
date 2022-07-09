<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Asset;

use MyMaps\Domain\Cartography\Command\Map\Asset\Filename;
use PhpSpec\ObjectBehavior;

class FilenameSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('my photo.jpg');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Filename::class);
    }

    function it is stringable()
    {
        $this->__toString()->shouldReturn('my-photo.jpg');
    }
}
