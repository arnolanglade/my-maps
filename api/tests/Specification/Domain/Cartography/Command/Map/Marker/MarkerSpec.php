<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\HideOnMapAccessibleThroughLink;
use MyMaps\Domain\Cartography\Command\Map\Marker\Link;
use MyMaps\Domain\Cartography\Command\Map\Marker\MapboxId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\Marker;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerDescription;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
use PhpSpec\ObjectBehavior;

class MarkerSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3247'),
            new MapboxId('poi.21344567'),
            new Username("arn0"),
            new Location(23.252353245, 43.5432563457),
            new MarkerName('marker name'),
            new Address('marker address'),
            new MarkerDescription('marker description'),
            new Link('http://url.com'),
            MarkerCategories::fromCodes('cat1', 'cat2'),
            new HideOnMapAccessibleThroughLink(true)
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(Marker::class);
    }

    function it builds a marker from state()
    {
        $this::fromState([
            'markerId' => 'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
            'mapboxId' => 'poi.21344567',
            'addedBy' => 'arn0',
            'latitude' => 23.252353245,
            'longitude' => 43.5432563457,
            'name' => 'marker name',
            'address' => 'marker address',
            'description' => 'marker description',
            'link' => 'http://url.com',
            'categories' => ['cat1', 'cat2'],
            'hideOnMapAccessibleThroughLink' => false,
        ])->shouldBeLike(
            new Marker(
                new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3247'),
                new MapboxId('poi.21344567'),
                new Username('arn0'),
                new Location(23.252353245, 43.5432563457),
                new MarkerName('marker name'),
                new Address('marker address'),
                new MarkerDescription('marker description'),
                new Link('http://url.com'),
                MarkerCategories::fromCodes('cat1', 'cat2'),
                new HideOnMapAccessibleThroughLink(false)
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
            new MarkerName('Bubar'),
            new Address('5 Rue Louis Blanc, 44200 Nantes'),
            new MarkerDescription('new marker description'),
            new Link('http://url.fr'),
            new Location(25.536562543, 21.64365356),
            MarkerCategories::fromCodes('beer'),
            new HideOnMapAccessibleThroughLink(false),
        )->shouldBeLike(null);

        $this->hasSameState(
            new Marker(
                new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3247'),
                new MapboxId('poi.21344567'),
                new Username('arn0'),
                new Location(25.536562543, 21.64365356),
                new MarkerName('Bubar'),
                new Address('5 Rue Louis Blanc, 44200 Nantes'),
                new MarkerDescription('new marker description'),
                new Link('http://url.fr'),
                MarkerCategories::fromCodes('beer'),
                new HideOnMapAccessibleThroughLink(false)
            )
        )->shouldReturn(true);
    }

    function it turns a marker into an array()
    {
        $this->toArray()->shouldReturn([
            'markerId' => 'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
            'mapboxId' => 'poi.21344567',
            'addedToMap' => true,
            'latitude' => 23.252353245,
            'longitude' => 43.5432563457,
            'name' => 'marker name',
            'address' => 'marker address',
            'description' => 'marker description',
            'link' => 'http://url.com',
            'categories' => "{cat1,cat2}",
            'addedBy' => "arn0",
            'hideOnMapAccessibleThroughLink' => true,
        ]);
    }

    function it checks if another marker has the same state()
    {
        $this->hasSameState(
            new Marker(
                new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3247'),
                new MapboxId('poi.21344567'),
                new Username('arn0'),
                new Location(23.252353245, 43.5432563457),
                new MarkerName('marker name'),
                new Address('marker address'),
                new MarkerDescription('marker description'),
                new Link('http://url.com'),
                MarkerCategories::fromCodes('cat1', 'cat2'),
                new HideOnMapAccessibleThroughLink(true)
            )
        )->shouldReturn(true);

        $this->hasSameState(
            new Marker(
                new MarkerId('bcb56835-0000-0000-0000-9e3d68fc3247'),
                new MapboxId('poi.42345'),
                new Username('laure'),
                new Location(12.2679890987, 87.213124322),
                new MarkerName('Bubar'),
                new Address('5 Rue Louis Blanc, 44200 Nantes'),
                new MarkerDescription('new marker description'),
                new Link('http://new-url.com'),
                MarkerCategories::fromCodes('bar'),
                new HideOnMapAccessibleThroughLink(false)
            )
        )->shouldReturn(false);
    }

    function it checks a marker equals another()
    {
        $this->equals(new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3247'))->shouldReturn(true);
        $this->equals(new MarkerId('8500fb2d-5cfc-4f11-bfcc-228cb098dbd6'))->shouldReturn(false);
    }
}
