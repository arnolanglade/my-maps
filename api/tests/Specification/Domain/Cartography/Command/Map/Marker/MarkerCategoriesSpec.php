<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use PhpSpec\ObjectBehavior;

class MarkerCategoriesSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new MarkerCategoryCode('bar'), new MarkerCategoryCode('pub'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerCategories::class);
    }

    function it builds categories from category codes()
    {
        $this::fromCodes('bar', 'pub', 'fast food')->shouldBeLike(
            new MarkerCategories(
                new MarkerCategoryCode('bar'),
                new MarkerCategoryCode('pub'),
                new MarkerCategoryCode('fast-food')
            )
        );
    }

    function it turns categories into an array()
    {
        $this->toArray()->shouldReturn(['bar', 'pub']);
    }
}
