<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Asset;

use MyMaps\Domain\Cartography\Command\Asset\Filename;
use PhpSpec\ObjectBehavior;

class FilenameSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('filename.jpg');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Filename::class);
    }

    function it has a state()
    {
        $this->toState()->shouldReturn('filename.jpg');
    }
}
