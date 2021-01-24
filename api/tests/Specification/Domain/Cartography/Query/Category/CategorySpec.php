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

    function it creates a map from state()
    {
        $category = $this::fromState([
            'code' => 'bar'
        ]);

        $category->hasSameState(new Category('bar'))->shouldReturn(true);
    }

    function it turns a category into an array()
    {
        $this->normalize()->shouldReturn([
            'code' => 'bar'
        ]);
    }

    function it checks if another map has the same state()
    {
        $this->hasSameState(new Category('bar'))->shouldReturn(true);
        $this->hasSameState(new Category('restaurant'))->shouldReturn(false);
    }
}
