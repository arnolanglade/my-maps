<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Domain\Cartography\Command\Category\CategoryCreated;
use MyMaps\Domain\Cartography\Command\Category\Color;
use PhpSpec\ObjectBehavior;

class CategorySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new CategoryCode('bar'), new Color('#f34b21'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(Category::class);
    }

    function it creates a category()
    {
        $category = $this::fromCode('bar');
        $category->hasSameState(new Category(new CategoryCode('bar'), new Color('#f34b21')))->shouldReturn(true);
        $category->hasRecordedEvent(CategoryCreated::class)->shouldReturn(true);

    }

    function it creates a category from state()
    {
        $map = $this::fromState([
            'code' => 'bar',
            'color' => '#f34b21',
        ]);

        $map->hasSameState(new Category(new CategoryCode('bar'), new Color('#f34b21')));
        $map->areRecordedEventsEmpties()->shouldReturn(true);
    }

    function it has a code()
    {
        $this->code()->shouldBeLike(new CategoryCode('bar'));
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
        $this->hasSameState(new Category(new CategoryCode('bar'), new Color('#f34b21')))->shouldReturn(true);
        $this->hasSameState(new Category(new CategoryCode('restaurant'), new Color('#f34231')))->shouldReturn(false);
    }
}
