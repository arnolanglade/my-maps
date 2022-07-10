<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\CartographersAllowedToEditMap;
use MyMaps\Domain\Cartography\Command\Map\Description;
use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\MapCreated;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\MapName;
use MyMaps\Domain\Cartography\Command\Map\MapEdited;
use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\HideOnMapAccessibleThroughLink;
use MyMaps\Domain\Cartography\Command\Map\Marker\Link;
use MyMaps\Domain\Cartography\Command\Map\Marker\MapboxId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\Marker;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerDescription;
use MyMaps\Domain\Cartography\Command\Map\MarkerEditedOnMap;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
use MyMaps\Domain\Cartography\Command\Map\MarkerAddedToMap;
use MyMaps\Domain\Cartography\Command\Map\MarkerDeletedFromMap;
use MyMaps\Domain\Cartography\Command\Map\Tag;
use PhpSpec\ObjectBehavior;
use Webmozart\Assert\Assert;

class MapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
            new Username('Pepito'),
            new MapName('Bons plans sur Nantes'),
            new Description('Ma vie sur Nantes'),
            new CartographersAllowedToEditMap(['Arnaud']),
            false,
            Tag::city(),
            ['005ae65b-9810-40f0-aa2b-2d169b67c640'],
            Marker::whatever(
                'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
                'poi.21344567',
                'arn0',
                23.252353245, 43.5432563457,
                'marker name',
                'marker address',
                'marker description',
                'http://url.com',
                ['cat1', 'cat2'],
                false,
                ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
                '2021-11-06 14:33:03.262470+0000',
            )
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(Map::class);
    }

    function it creates a map()
    {
        $map = $this::create(
            'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'Pepito',
            'Bons plans sur Nantes',
            'Ma vie sur Nantes',
            ['Arnaud'],
            true,
            'travel',
        );

        $map->hasSameState(Map::whatever(
            'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'Pepito',
            'Bons plans sur Nantes',
            'Ma vie sur Nantes',
            ['Arnaud'],
            true,
            'travel',
        ))->shouldReturn(true);
        $map->hasRecordedEvent(MapCreated::class)->shouldReturn(true);
    }

    function it builds a map from whatever()
    {
        $map = $this::whatever(
            'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'Pepito',
            'Bons plans sur Nantes',
            'Ma vie sur Nantes',
            ['Arnaud'],
            true,
            'travel',
            Marker::whatever()
        );

        $map->hasSameState(Map::whatever(
            'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'Pepito',
            'Bons plans sur Nantes',
            'Ma vie sur Nantes',
            ['Arnaud'],
            true,
            'travel',
            Marker::whatever(),
        ))->shouldReturn(true);
        $map->recordedMessages()->shouldReturn([]);
    }

    function it creates a map from state()
    {
        $map = $this::fromState([
            'mapId' => 'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'owner' => 'Pepito',
            'name' => 'Bons plans sur Nantes',
            'description' => 'Ma vie sur Nantes',
            'cartographersAllowedToEditMap' => '["Arnaud","Laure"]',
            'accessibleThroughLink' => false,
            'tag' => 'city',
            'markers' => '[{"markerId":"bcb56835-7753-4e6f-acb1-9e3d68fc3247","addedBy":"arn0","mapboxId":"poi.21344567","latitude":23.252353245,"longitude":43.5432563457, "name": "Bubar", "address": "5 Rue Louis Blanc, 44200 Nantes", "description": "marker description", "link": "http://url.com", "categories": ["bar"], "hideOnMapAccessibleThroughLink": false, "markerGallery": [],"addedAt": "2021-11-06 14:33:03.262470+0000"}]',
        ]);

        $map->hasSameState(Map::whatever(
            'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'Pepito',
            'Bons plans sur Nantes',
            'Ma vie sur Nantes',
            ['Arnaud', 'Laure'],
            false,
            'city',
            Marker::whatever(
                'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
                'poi.21344567',
                'arn0',
                23.252353245, 43.5432563457,
                'Bubar',
                '5 Rue Louis Blanc, 44200 Nantes',
                'marker description',
                'http://url.com',
                ['bar'],
                false,
                [],
                '2021-11-06 14:33:03.262470+0000',
            )
        ))->shouldReturn(true);
        $map->areRecordedEventsEmpties()->shouldReturn(true);
    }

    function it adds marker to the map()
    {
        $this->beConstructedWith(
            new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
            new Username('Pepito'),
            new MapName('Bons plans sur Nantes'),
            new Description('Ma vie sur Nantes'),
            new CartographersAllowedToEditMap(['Arnaud']),
            false,
            Tag::city(),
            [],
        );

        $this->addMarker(
            '1342dc2e-dd40-4ef4-ba68-9f9fb40a2554',
            'arn0',
            'poi.21344567',
            23.252353245,
            43.5432563457,
            'Bubar',
            '5 Rue Louis Blanc, 44200 Nantes',
            'marker description',
            'http://url.com',
            ['bar'],
            false,
            '2021-12-06 14:33:03.262470+0000',
        )->shouldReturn(null);

        $this->hasSameState(Map::whatever(
            markers: Marker::whatever(
                '1342dc2e-dd40-4ef4-ba68-9f9fb40a2554',
                'poi.21344567',
                'arn0',
                23.252353245, 43.5432563457,
                'Bubar',
                '5 Rue Louis Blanc, 44200 Nantes',
                'marker description',
                'http://url.com',
                ['bar'],
                false,
                [],
                '2021-12-06 14:33:03.262470+0000',
            ))
        )->shouldReturn(true);

        $this->hasRecordedEvent(MarkerAddedToMap::class)->shouldReturn(true);
    }

    function it edits marker on the map()
    {
        $this->editMarker(
            'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
            'Bubar pub',
            '15 Rue Louis Blanc, 44200 Nantes',
            'new marker description',
            'http://url.fr',
            25.536562543,
            21.64365356,
            ['beer'],
            false,
        )->shouldReturn(null);

        $this->hasSameState(
            Map::whatever(
                markers: Marker::whatever(
                    'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
                    'poi.21344567',
                    'arn0',
                    25.536562543, 21.64365356,
                    'Bubar pub',
                    '15 Rue Louis Blanc, 44200 Nantes',
                    'new marker description',
                    'http://url.fr',
                    ['beer'],
                    false,
                    ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
                    '2021-11-06 14:33:03.262470+0000',
                ),
            )
        )->shouldReturn(true);

        $this->hasRecordedEvent(MarkerEditedOnMap::class)->shouldReturn(true);
    }

    function it raises an error if an unknown marker is edited()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('editMarker', [
            'poi.2134456733654365688673421',
            'Bubar pub',
            '15 Rue Louis Blanc, 44200 Nantes',
            'new marker description',
            'http://url.fr',
            25.536562543,
            21.64365356,
            ['beer'],
            false,
        ]);
    }

    function it deletes marker from the map()
    {
        $this->deleteMarker(new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3247'))->shouldReturn(null);

        $this->hasSameState(Map::whatever())->shouldReturn(true);

        $this->hasRecordedEvent(MarkerDeletedFromMap::class)->shouldReturn(true);
    }

    function it edits the map()
    {
        $this->edit(
            'Bons plans sur Bordeaux', 
            'Ma vie sur Bordeaux', 
            ['Laure', 'Arnaud'], 
            false,
            'travel',
        )->shouldReturn(null);

        $this->hasSameState(
            Map::whatever(
                'e9a01a8a-9d40-476e-a946-06b159cd484a',
                'Pepito',
                'Bons plans sur Bordeaux',
                'Ma vie sur Bordeaux',
                ['Laure', 'Arnaud'],
                false,
                'travel',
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
                    HideOnMapAccessibleThroughLink::no(),
                    ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
                    new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
                )
            )
        )->shouldReturn(true);

        $this->hasRecordedEvent(MapEdited::class)->shouldReturn(true);
    }

    function it raises an error if the given state do not has expected keys()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromState', [[
            'mapId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
        ]]);
    }

    function it has a id()
    {
        $this->id()->shouldBeLike(new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'));
    }

    function it checks if a cartographer can edit the map()
    {
        $this->isEditableBy(new Username('Pepita'))->shouldReturn(false);
        $this->isEditableBy(new Username('Pepito'))->shouldReturn(true);
        $this->isEditableBy(new Username('Arnaud'))->shouldReturn(true);
    }

    function it checks if marker has been added to the map()
    {
        $this->hasMarker(new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3247'))->shouldReturn(true);
        $this->hasMarker(new MarkerId('7990c80c-f835-4e82-b6d4-b69c485ff26b'))->shouldReturn(false);
    }

    function it turns an map into an array()
    {
        $this->toState()->shouldReturn([
            'mapId' => 'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'owner' => 'Pepito',
            'name' => 'Bons plans sur Nantes',
            'description' => 'Ma vie sur Nantes',
            'cartographersAllowedToEditMap' => '{Arnaud}',
            'accessibleThroughLink' => false,
            'tag' => 'city',
            'markerCategories' => '{cat1,cat2}',
            'markers' => [
                [
                    'markerId' => 'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
                    'mapboxId' => 'poi.21344567',
                    'latitude' => 23.252353245,
                    'longitude' => 43.5432563457,
                    'name' => 'marker name',
                    'address' => 'marker address',
                    'description' => 'marker description',
                    'link' => 'http://url.com',
                    'categories' => "{cat1,cat2}",
                    'addedBy' => "arn0",
                    'hideOnMapAccessibleThroughLink' => false,
                    'addedAt' => '2021-11-06 14:33:03.262470+0000',
                    'markerGallery' => '{fe636f43-a6aa-4b74-a1d4-fd9935403aaf}',
                ],
            ],
        ]);
    }

    function it gathers all marker categories when it is turned into an array()
    {
        $this->beConstructedWith(
            new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
            new Username('Pepito'),
            new MapName('Bons plans sur Nantes'),
            new Description('Ma vie sur Nantes'),
            new CartographersAllowedToEditMap(['Arnaud']),
            true,
            Tag::city(),
            ['005ae65b-9810-40f0-aa2b-2d169b67c640'],
            new Marker(
                new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3247'),
                new MapboxId('poi.21344567'),
                new Username('arn0'),
                new Location(23.252353245, 43.5432563457),
                new MarkerName('marker name'),
                new Address('5 Rue Louis Blanc, 44200 Nantes'),
                new MarkerDescription('marker description'),
                new Link('http://url.com'),
                MarkerCategories::fromCodes('bar', 'restaurant'),
                HideOnMapAccessibleThroughLink::yes(),
                [],
                new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
            ),
            new Marker(
                new MarkerId('bcb56835-7753-4e6f-acb1-9e3d68fc3248'),
                new MapboxId('poi.76574676'),
                new Username('arn0'),
                new Location(23.252353245, 43.5432563457),
                new MarkerName('Bradies'),
                new Address('marker adress'),
                new MarkerDescription('marker description'),
                new Link('http://url.com'),
                MarkerCategories::fromCodes('bar', 'pub'),
                HideOnMapAccessibleThroughLink::yes(),
                [],
                new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
            )
        );

        $this->toState()['markerCategories']->shouldReturn('{bar,pub,restaurant}');
    }

    function it adds assets to the map gallery()
    {
        $this->beConstructedWith(
            new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
            new Username('Pepito'),
            new MapName('Bons plans sur Nantes'),
            new Description('Ma vie sur Nantes'),
            new CartographersAllowedToEditMap(['Arnaud']),
            true,
            Tag::city(),
            [],
        );

        $this->addAssetsToMapGallery('ffd71981-591b-4e86-926d-b37ec19661f3')->shouldReturn(null);

        $this->hasSameState(
            new Map(
                new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
                new Username('Pepito'),
                new MapName('Bons plans sur Nantes'),
                new Description('Ma vie sur Nantes'),
                new CartographersAllowedToEditMap(['Arnaud']),
                true,
                Tag::city(),
                ['ffd71981-591b-4e86-926d-b37ec19661f3'],
            )
        )->shouldReturn(true);
    }

    function it adds assets to the marker gallery()
    {
        $this->associateAssetsToMarker('bcb56835-7753-4e6f-acb1-9e3d68fc3247', ['005ae65b-9810-40f0-aa2b-2d169b67c640'])->shouldReturn(null);

        $this->hasSameState(
            new Map(
                new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
                new Username('Pepito'),
                new MapName('Bons plans sur Nantes'),
                new Description('Ma vie sur Nantes'),
                new CartographersAllowedToEditMap(['Arnaud']),
                false,
                Tag::city(),
                ['005ae65b-9810-40f0-aa2b-2d169b67c640'],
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
                    HideOnMapAccessibleThroughLink::no(),
                    ['005ae65b-9810-40f0-aa2b-2d169b67c640'],
                    new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
                )
            )
        )->shouldReturn(true);
    }

    function it checks if another map has the same state()
    {
        $this->hasSameState(
            new Map(
                new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
                new Username('Pepito'),
                new MapName('Bons plans sur Nantes'),
                new Description('Ma vie sur Nantes'),
                new CartographersAllowedToEditMap(['Arnaud']),
                false,
                Tag::city(),
                ['005ae65b-9810-40f0-aa2b-2d169b67c640'],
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
                    HideOnMapAccessibleThroughLink::no(),
                    ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
                    new \Safe\DateTimeImmutable('2021-11-06 14:33:03.262470+0000'),
                ),
            )
        )->shouldReturn(true);

        $this->hasSameState(
            new Map(
                new MapId('e9a01a8a-0000-0000-0000-06b159cd484a'),
                new Username('arn0'),
                new MapName('Bons plans sur Bordeaux'),
                new Description('Ma vie sur Bordeaux'),
                new CartographersAllowedToEditMap(['Laure']),
                true,
                Tag::travel(),
                ['bcb56835-0000-0000-0000-9e3d68fc3247'],
                new Marker(
                    new MarkerId('bcb56835-0000-0000-0000-9e3d68fc3247'),
                    new MapboxId('poi.123456789'),
                    new Username('arn0'),
                    new Location(23.252353245, 43.5432563457),
                    new MarkerName('new Bubar'),
                    new Address('5 Rue Louis Blanc, 44200 Bordeaux'),
                    new MarkerDescription('new marker description'),
                    new Link('http://new-url.com'),
                    MarkerCategories::fromCodes('pub'),
                    HideOnMapAccessibleThroughLink::no(),
                    [],
                    new \Safe\DateTimeImmutable('2021-12-06 14:33:03.262470+0000'),
                )
            )
        )->shouldReturn(false);
    }

    function it turns a map into a string()
    {
        $this->__toString()->shouldReturn('Bons plans sur Nantes');
    }
}
