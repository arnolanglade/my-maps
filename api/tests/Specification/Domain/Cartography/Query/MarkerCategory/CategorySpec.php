<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MarkerCategory;

use MyMaps\Domain\Cartography\Query\MarkerCategory\Category;
use PhpSpec\ObjectBehavior;

class CategorySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('bar', 'bar-icon');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Category::class);
    }

    function it creates a category from state with a code that matches an icon()
    {
        $category = $this::fromState([
            'code' => 'bar',
            'icon' => 'bar-icon',
        ]);

        $category->hasSameState(new Category('bar', 'bar-icon'))->shouldReturn(true);
    }

    function it turns a category into an array()
    {
        $this->normalize()->shouldReturn([
            'code' => 'bar',
            'icon' => 'bar-icon'
        ]);
    }

    function it checks if another map has the same state()
    {
        $this->hasSameState(new Category('bar', 'bar-icon'))->shouldReturn(true);
        $this->hasSameState(new Category('restaurant', 'bar-icon'))->shouldReturn(false);
    }
}
