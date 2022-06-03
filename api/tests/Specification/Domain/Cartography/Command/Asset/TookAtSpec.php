<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Asset;

use MyMaps\Domain\Cartography\Command\Asset\TookAt;
use PhpSpec\ObjectBehavior;

class TookAtSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('2021-11-06 14:33:03');
    }

    function it is initializable()
    {
        $this->shouldHaveType(TookAt::class);
    }

    function it turns object into its state representation()
    {
        $this->toState()->shouldReturn('2021-11-06 14:33:03');
    }
}
