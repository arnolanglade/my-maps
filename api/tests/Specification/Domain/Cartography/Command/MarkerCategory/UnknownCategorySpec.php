<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\CategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\UnknownCategory;
use PhpSpec\ObjectBehavior;

class UnknownCategorySpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(UnknownCategory::class);
    }

    function it is an exception()
    {
        $this->shouldHaveType(\Exception::class);
    }

    function it builds itself from an map identifier()
    {
        $this::withCode(new CategoryCode('bar'))
            ->getMessage()
            ->shouldReturn("There is no category with the code 'bar'");
    }
}
