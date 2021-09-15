<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\CategoryCode;
use PhpSpec\ObjectBehavior;

class CategoryCodeSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('bar');
    }

    function it is initializable()
    {
        $this->shouldHaveType(CategoryCode::class);
    }

    function it raises an error if if the given code is empty()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['']);
    }

    function it turns a category code into a string()
    {
        $this->__toString()->shouldReturn('bar');
    }
}
