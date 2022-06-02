<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Asset;

use MyMaps\Domain\Cartography\Command\Asset\TookAt;
use PhpSpec\ObjectBehavior;

class TookAtSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('13-10-2002');
    }

    function it is initializable()
    {
        $this->shouldHaveType(TookAt::class);
    }

    function it turns object into its state representation()
    {
        $this->toState()->shouldReturn('13-10-2002');
    }
}
