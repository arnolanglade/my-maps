<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Category;

use MyMaps\Domain\Cartography\Query\Category\Category;
use PhpSpec\ObjectBehavior;

class CategorySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('bar');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Category::class);
    }

    function it turns a category into an array()
    {
        $this->normalize()->shouldReturn([
            'code' => 'bar'
        ]);
    }
}
