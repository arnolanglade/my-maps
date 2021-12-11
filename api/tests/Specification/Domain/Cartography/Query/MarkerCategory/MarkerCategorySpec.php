<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MarkerCategory;

use MyMaps\Domain\Cartography\Query\MarkerCategory\MarkerCategory;
use PhpSpec\ObjectBehavior;

class MarkerCategorySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('bar', 'bar-icon', '#d9135c', 'label-en', 'label-fr');
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerCategory::class);
    }

    function it creates a category from state with a code that matches an icon()
    {
        $category = $this::fromState([
            'code' => 'bar',
            'icon' => 'bar',
            'labelEn' => 'label-en',
            'labelFr' => 'label-fr',
        ]);

        $category->hasSameState(
            new MarkerCategory('bar', 'bar', '#D4930C', 'label-en', 'label-fr')
        )->shouldReturn(true);
    }

    function it turns a category into an array()
    {
        $this->normalize()->shouldReturn([
            'code' => 'bar',
            'icon' => 'bar-icon',
            'iconColor' => '#d9135c',
            'labelEn' => 'label-en',
            'labelFr' => 'label-fr',
        ]);
    }

    function it checks if another map has the same state()
    {
        $this->hasSameState(
            new MarkerCategory('bar', 'bar-icon', '#d9135c', 'label-en', 'label-fr')
        )->shouldReturn(true);
        $this->hasSameState(
            new MarkerCategory('restaurant', 'bar-icon', '#d91333', 'label', 'label')
        )->shouldReturn(false);
    }
}
