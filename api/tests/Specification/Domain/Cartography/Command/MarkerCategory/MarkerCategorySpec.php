<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategory;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCreated;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryIconChanged;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Color;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Icon;
use PhpSpec\ObjectBehavior;

class MarkerCategorySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new MarkerCategoryCode('bar'), new Icon('bar'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerCategory::class);
    }

    function it creates a category()
    {
        $category = $this::fromCode('bar');
        $category->hasSameState(new MarkerCategory(new MarkerCategoryCode('bar'), Icon::none()))->shouldReturn(true);
        $category->hasRecordedEvent(MarkerCategoryCreated::class)->shouldReturn(true);

    }

    function it creates a category from state()
    {
        $map = $this::fromState([
            'code' => 'bar',
            'icon' => 'bar',
        ]);

        $map->hasSameState(new MarkerCategory(new MarkerCategoryCode('bar'), new Icon('bar')))->shouldReturn(true);
        $map->areRecordedEventsEmpties()->shouldReturn(true);
    }

    function it has a code()
    {
        $this->code()->shouldBeLike(new MarkerCategoryCode('bar'));
    }

    function it changes the icon()
    {
        $this->changeIcon('restaurant')->shouldReturn(null);

        $this->hasSameState(new MarkerCategory(new MarkerCategoryCode('bar'), new Icon('restaurant')))->shouldReturn(true);
        $this->hasRecordedEvent(MarkerCategoryIconChanged::class)->shouldReturn(true);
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
        $this->hasSameState(new MarkerCategory(new MarkerCategoryCode('bar'), new Icon('bar')))->shouldReturn(true);
        $this->hasSameState(new MarkerCategory(new MarkerCategoryCode('restaurant'), new Icon('bar')))->shouldReturn(false);
    }
}
