<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Asset;

use MyMaps\Domain\Cartography\Command\Asset\Filename;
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
