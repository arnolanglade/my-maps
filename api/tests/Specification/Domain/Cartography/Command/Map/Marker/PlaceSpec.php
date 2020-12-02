<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\Place;
use PhpSpec\ObjectBehavior;

class PlaceSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('place name', 'place address', ['cat1', 'cat2']);
    }

    function it is initializable()
    {
        $this->shouldHaveType(Place::class);
    }

    function it turns a place into an array()
    {
        $this->toArray()->shouldReturn([
            'name' => 'place name',
            'address' => 'place address',
            'categories' => ['cat1', 'cat2'],
        ]);
    }
}
