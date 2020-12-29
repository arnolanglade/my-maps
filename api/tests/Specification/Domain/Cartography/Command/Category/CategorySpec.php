<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Category\CategoryCreated;
use PhpSpec\ObjectBehavior;

class CategorySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('bar', '#f34b21');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Category::class);
    }

    function it creates a category()
    {
        $category = $this::create('bar');
        $category->hasSameState(new Category('bar', '#f34b21'))->shouldReturn(true);
        $category->hasRecordedEvent(CategoryCreated::class)->shouldReturn(true);

    }

    function it creates a category from state()
    {
        $map = $this::fromState([
            'code' => 'bar',
            'color' => '#f34b21',
        ]);

        $map->hasSameState(new Category('bar', '#f34b21'));
        $map->areRecordedEventsEmpties()->shouldReturn(true);
    }

    function it turns an map into an array()
    {
        $this->toState()->shouldReturn([
            'code' => 'bar',
            'color' => '#f34b21',
        ]);
    }

    function it checks if another category has the same state()
    {
        $this->hasSameState(new Category('bar', '#f34b21'))->shouldReturn(true);
        $this->hasSameState(new Category('restaurant', '#f34bS1'))->shouldReturn(false);
    }
}
