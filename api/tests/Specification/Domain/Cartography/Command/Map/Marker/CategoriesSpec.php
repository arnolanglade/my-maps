<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Domain\Cartography\Command\Map\Marker\Categories;
use PhpSpec\ObjectBehavior;

class CategoriesSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new CategoryCode('bar'), new CategoryCode('pub'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(Categories::class);
    }

    function it builds categories from category codes()
    {
        $this::fromCodes('bar', 'pub')->shouldBeLike(new Categories(new CategoryCode('bar'), new CategoryCode('pub')));
    }

    function it turns categories into an array()
    {
        $this->toArray()->shouldReturn(['bar', 'pub']);
    }
}
