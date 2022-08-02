<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\CartographersAllowedToEditMap;
use MyMaps\Domain\Cartography\Command\Map\Description;
use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\MapName;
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
use MyMaps\Domain\Cartography\Command\Map\Tag;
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
            HideOnMapAccessibleThroughLink::yes(),
            ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
            new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(Marker::class);
    }

    function it builds a marker from whatever()
    {
        $marker = $this::whatever(
            'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
            'poi.21344567',
            'arn0',
            23.252353245,
            43.5432563457,
            'marker name',
            'marker address',
            'marker description',
            'http://url.com',
            ['cat1', 'cat2'],
            false,
            ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
            '2021-11-06 14:33:03.262470+0000',
        );

        $marker->shouldBeLike(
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
                new HideOnMapAccessibleThroughLink(false),
                ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
                new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
            )
        );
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
            'markerGallery' => ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
            'addedAt' => '2021-11-06 14:33:03.262470+0000',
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
                new HideOnMapAccessibleThroughLink(false),
                ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
                new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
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
            HideOnMapAccessibleThroughLink::no(),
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
                HideOnMapAccessibleThroughLink::no(),
                ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
                new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
            )
        )->shouldReturn(true);
    }

    function it turns a marker into an array()
    {
        $this->toState()->shouldReturn([
            'markerId' => 'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
            'mapboxId' => 'poi.21344567',
            'latitude' => 23.252353245,
            'longitude' => 43.5432563457,
            'name' => 'marker name',
            'address' => 'marker address',
            'description' => 'marker description',
            'link' => 'http://url.com',
            'categories' => ['cat1', 'cat2'],
            'addedBy' => "arn0",
            'hideOnMapAccessibleThroughLink' => true,
            'addedAt' => '2021-11-06 14:33:03.262470+0000',
            'markerGallery' => ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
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
                HideOnMapAccessibleThroughLink::yes(),
                ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
                new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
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
                HideOnMapAccessibleThroughLink::no(),
                [],
                new \Safe\DateTimeImmutable('2021-12-06 14:33:03.262470+0000'),
            )
        )->shouldReturn(false);
    }
    function it adds assets to the marker gallery()
    {
        $this->addAssetsToMarkerGallery(['005ae65b-9810-40f0-aa2b-2d169b67c640'])->shouldReturn(null);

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
                HideOnMapAccessibleThroughLink::yes(),
                ['005ae65b-9810-40f0-aa2b-2d169b67c640'],
                new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
            )
        )->shouldReturn(true);
    }

    function it has marker categories code()
    {
        $this->markerCategoriesCode()->shouldReturn(['cat1', 'cat2']);
    }

    function it checks a marker equals another()
    {
        $this->equals(new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3247'))->shouldReturn(true);
        $this->equals(new MarkerId('8500fb2d-5cfc-4f11-bfcc-228cb098dbd6'))->shouldReturn(false);
    }
}
