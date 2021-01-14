<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\MapName;
use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\Marker;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\Name;
use MyMaps\Domain\Cartography\Command\Map\MarkerEditedOnMap;
use PhpSpec\ObjectBehavior;

class MarkerSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MarkerId('poi.21344567'),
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
            'latitude' => 23.252353245,
            'longitude' => 43.5432563457,
            'name' => 'marker name',
            'address' => 'marker address',
            'categories' => ['cat1', 'cat2'],
        ])->shouldBeLike(
            new Marker(
                new MarkerId('poi.21344567'),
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

    function it edits marker properties()
    {
        $this->edit(
            new Name('Bubar'),
            MarkerCategories::fromCodes('beer')
        )->shouldBeLike(null);

        $this->hasSameState(
            new Marker(
                new MarkerId('poi.21344567'),
                new Location(23.252353245, 43.5432563457),
                new Name('Bubar'),
                new Address('marker address'),
                MarkerCategories::fromCodes('beer')
            )
        )->shouldReturn(true);
    }

    function it turns a marker into an array()
    {
        $this->toArray()->shouldReturn([
            'markerId' => 'poi.21344567',
            'addedToMap' => true,
            'latitude' => 23.252353245,
            'longitude' => 43.5432563457,
            'name' => 'marker name',
            'address' => 'marker address',
            'categories' => "{cat1,cat2}",
        ]);
    }

    function it checks if another marker has the same state()
    {
        $this->hasSameState(
            new Marker(
                new MarkerId('poi.21344567'),
                new Location(23.252353245, 43.5432563457),
                new Name('marker name'),
                new Address('marker address'),
                MarkerCategories::fromCodes('cat1', 'cat2')
            )
        )->shouldReturn(true);

        $this->hasSameState(
            new Marker(
                new MarkerId('poi.76574675'),
                new Location(12.2679890987, 87.213124322),
                new Name('Bubar'),
                new Address('5 Rue Louis Blanc, 44200 Nantes'),
                MarkerCategories::fromCodes('bar')
            )
        )->shouldReturn(false);
    }

    function it checks a marker equals another()
    {
        $this->equals(new MarkerId('poi.21344567'))->shouldReturn(true);
        $this->equals(new MarkerId('poi.564321354'))->shouldReturn(false);
    }
}
