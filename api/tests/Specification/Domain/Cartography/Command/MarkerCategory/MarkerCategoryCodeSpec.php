<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use PhpSpec\ObjectBehavior;

class MarkerCategoryCodeSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('bar');
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerCategoryCode::class);
    }

    function it raises an error if if the given code is empty()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['']);
    }

    function it turns a category code into a string()
    {
        $this->__toString()->shouldReturn('bar');
    }

    function it turns any spaces into a dash()
    {
        $this->beConstructedWith('bar restaurant');
        $this->__toString()->shouldReturn('bar-restaurant');
    }

    function it turns any uppercase letters into a lowercase letters()
    {
        $this->beConstructedWith('Bar');
        $this->__toString()->shouldReturn('bar');
    }
}
