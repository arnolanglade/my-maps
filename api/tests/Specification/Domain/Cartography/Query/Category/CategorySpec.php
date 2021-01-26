<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Category;

use MyMaps\Domain\Cartography\Query\Category\Category;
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
        ]);

        $category->hasSameState(new Category('bar', 'bar'))->shouldReturn(true);
    }

    function it creates a category from state without any code that matches an icon()
    {
        $category = $this::fromState([
            'code' => 'cat1',
        ]);

        $category->hasSameState(new Category('cat1', ''))->shouldReturn(true);
    }

    function it creates a category from code that matches an icon()
    {
        $category = $this::fromCode('bar');

        $category->hasSameState(new Category('bar', 'bar'))->shouldReturn(true);
    }

    function it creates a category from code that does not match an icon()
    {
        $category = $this::fromCode('cat1');

        $category->hasSameState(new Category('cat1', ''))->shouldReturn(true);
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
