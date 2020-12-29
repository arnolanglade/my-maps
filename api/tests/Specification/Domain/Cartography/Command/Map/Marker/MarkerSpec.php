<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\Marker;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\Icon;
use MyMaps\Domain\Cartography\Command\Map\Marker\Name;
use PhpSpec\ObjectBehavior;

class MarkerSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MarkerId('poi.21344567'),
            new Icon('marker'),
            new Location(23.252353245, 43.5432563457),
            new Name('marker name'),
            new Address('marker address'),
            MarkerCategories::fromCodes('cat1', 'cat2')
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(Marker::class);
    }

    function it builds a marker from state()
    {
        $this::fromState([
            'markerId' => 'poi.21344567',
            'icon' => 'marker',
            'latitude' => 23.252353245,
            'longitude' => 43.5432563457,
            'placeName' => 'marker name',
            'placeAddress' => 'marker address',
            'placeCategories' => ['cat1', 'cat2'],
        ])->shouldBeLike(
            new Marker(
                new MarkerId('poi.21344567'),
                new Icon('marker'),
                new Location(23.252353245, 43.5432563457),
                new Name('marker name'),
                new Address('marker address'),
                MarkerCategories::fromCodes('cat1', 'cat2')
            )
        );
    }

    function it raises an error if the given state do not has expected keys()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromState', [[
            'mapId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
            'field' => 'value',
        ]]);
    }

    function it turns a marker into an array()
    {
        $this->toArray()->shouldReturn([
            'markerId' => 'poi.21344567',
            'icon' => 'marker',
            'addedToMap' => true,
            'latitude' => 23.252353245,
            'longitude' => 43.5432563457,
            'placeName' => 'marker name',
            'placeAddress' => 'marker address',
            'placeCategories' => ['cat1', 'cat2'],
        ]);
    }

    function it checks a marker equals another()
    {
        $this->equals(new MarkerId('poi.21344567'))->shouldReturn(true);
        $this->equals(new MarkerId('poi.564321354'))->shouldReturn(false);
    }
}
