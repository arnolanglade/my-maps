<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\Category;
use MyMaps\Domain\Cartography\Command\MarkerCategory\CategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\CategoryCreated;
use MyMaps\Domain\Cartography\Command\MarkerCategory\CategoryIconChanged;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Color;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Icon;
use PhpSpec\ObjectBehavior;

class CategorySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new CategoryCode('bar'), new Icon('bar'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(Category::class);
    }

    function it creates a category()
    {
        $category = $this::fromCode('bar');
        $category->hasSameState(new Category(new CategoryCode('bar'), Icon::none()))->shouldReturn(true);
        $category->hasRecordedEvent(CategoryCreated::class)->shouldReturn(true);

    }

    function it creates a category from state()
    {
        $map = $this::fromState([
            'code' => 'bar',
            'icon' => 'bar',
        ]);

        $map->hasSameState(new Category(new CategoryCode('bar'), new Icon('bar')))->shouldReturn(true);
        $map->areRecordedEventsEmpties()->shouldReturn(true);
    }

    function it has a code()
    {
        $this->code()->shouldBeLike(new CategoryCode('bar'));
    }

    function it changes the icon()
    {
        $this->changeIcon('restaurant')->shouldReturn(null);

        $this->hasSameState(new Category(new CategoryCode('bar'), new Icon('restaurant')))->shouldReturn(true);
        $this->hasRecordedEvent(CategoryIconChanged::class)->shouldReturn(true);
    }

    function it turns an map into an array()
    {
        $this->toState()->shouldReturn([
            'code' => 'bar',
            'icon' => 'bar',
        ]);
    }

    function it checks if another category has the same state()
    {
        $this->hasSameState(new Category(new CategoryCode('bar'), new Icon('bar')))->shouldReturn(true);
        $this->hasSameState(new Category(new CategoryCode('restaurant'), new Icon('bar')))->shouldReturn(false);
    }
}
