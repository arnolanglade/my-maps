<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\UnknownMarkerCategory;
use PhpSpec\ObjectBehavior;

class UnknownMarkerCategorySpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(UnknownMarkerCategory::class);
    }

    function it is an exception()
    {
        $this->shouldHaveType(\Exception::class);
    }

    function it builds itself from an map identifier()
    {
        $this::withCode(new MarkerCategoryCode('bar'))
            ->getMessage()
            ->shouldReturn("There is no category with the code 'bar'");
    }
}
