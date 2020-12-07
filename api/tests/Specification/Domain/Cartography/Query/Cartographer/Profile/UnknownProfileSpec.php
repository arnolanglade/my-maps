<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Cartographer\Profile;

use MyMaps\Domain\Cartography\Query\Cartographer\Profile\UnknownProfile;
use PhpSpec\ObjectBehavior;

class UnknownProfileSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(UnknownProfile::class);
    }

    function it is an exception()
    {
        $this->shouldHaveType(\Exception::class);
    }

    function it builds itself from an username()
    {
        $this::withUsername('Pepito')
            ->getMessage()
            ->shouldReturn("There is no profile with the username 'Pepito'");
    }
}
