<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\IsPremium;
use PhpSpec\ObjectBehavior;

class IsPremiumSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(IsPremium::class);
    }
}
