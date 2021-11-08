<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Domain\Cartography\Query\Map\Map;
use MyMaps\Domain\Cartography\Query\Map\Marker;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use PhpSpec\ObjectBehavior;

class MapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'Bons plans sur Nantes',
            'Ma vie sur Nantes',
            ['Pepito', 'Arnaud'],
            false,
            'arn0',
            'city',
            [
                new Marker(
                    '2e22839b-1917-4609-8a33-9edf7c70ed6e',
                    'poi.76574675',
                    12.2679890987,
                    87.213124322,
                    'Bubar',
                    '5 Rue Louis Blanc, 44200 Nantes',
                    'Super pub',
                    'http://url.com',
                    [
                        ['code' => 'alcohol', 'icon' => ''],
                        ['code' => 'bar', 'icon' => 'bar'],
                    ],
                    false,
                    '2021-11-06 10:29:02.112856+00',
                )
            ],
            ['pub', 'bar']
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(Map::class);
    }

    function it is a read model()
    {
        $this->shouldImplement(ReadModel::class);
    }

    function it creates a map from state()
    {
        $map = $this::fromState([
            'mapId' => 'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'name' => 'Bons plans sur Nantes',
            'description' => 'Ma vie sur Nantes',
            'cartographersAllowedToEditMap' => '["Pepito", "Arnaud"]',
            'accessibleThroughLink' => false,
            'owner' => 'arn0',
            'tag' => 'city',
            'markers' => '[{"markerId":"2e22839b-1917-4609-8a33-9edf7c70ed6e","mapboxId":"poi.76574675","latitude":12.2679890987,"longitude":87.213124322, "name": "Bubar", "address": "5 Rue Louis Blanc, 44200 Nantes", "categoryOrder": ["bar"], "description": "Super pub", "link": "http://url.com", "categories": [{"code":"bar", "icon":"bar"}], "hideOnMapAccessibleThroughLink": false, "addedAt": "2021-11-06 10:29:02.112856+00"}]',
            'markerCategories' => '["bar", "restaurant"]'
        ]);

        $map->hasSameState(
            new Map(
                'e9a01a8a-9d40-476e-a946-06b159cd484a',
                'Bons plans sur Nantes',
                'Ma vie sur Nantes',
                ['Pepito', 'Arnaud'],
                false,
                'arn0',
                'city',
                [
                    new Marker(
                        '2e22839b-1917-4609-8a33-9edf7c70ed6e',
                        'poi.76574675',
                        12.2679890987,
                        87.213124322,
                        'Bubar',
                        '5 Rue Louis Blanc, 44200 Nantes',
                        'Super pub',
                        'http://url.com',
                        [
                            ['code' => 'bar', 'icon' => 'bar'],
                        ],
                        false,
                        '2021-11-06 10:29:02.112856+00',
                    ),
                ],
                ['bar', 'restaurant'],
            )
        )->shouldReturn(true);
    }

    function it raises an error if the given state do not has expected keys()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromState', [[
            'mapId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
        ]]);
    }

    function it checks if another map has the same state()
    {
        $this->hasSameState(
            new Map(
                'e9a01a8a-9d40-476e-a946-06b159cd484a',
                'Bons plans sur Nantes',
                'Ma vie sur Nantes',
                ['Pepito', 'Arnaud'],
                false,
                'arn0',
                'city',
                [
                    new Marker(
                        '2e22839b-1917-4609-8a33-9edf7c70ed6e',
                        'poi.76574675',
                        12.2679890987,
                        87.213124322,
                        'Bubar',
                        '5 Rue Louis Blanc, 44200 Nantes',
                        'Super pub',
                        'http://url.com',
                        [
                            ['code' => 'alcohol', 'icon' => ''],
                            ['code' => 'bar', 'icon' => 'bar'],
                        ],
                        false,
                        '2021-11-06 10:29:02.112856+00',
                    )
                ],
                ['pub', 'bar']
            )
        )->shouldReturn(true);

        $this->hasSameState(
            new Map(
                'e9a01a8a-9d40-476e-a946-06b159cd484a',
                'Nantes',
                'Nantes',
                ['Pepito'],
                false,
                'arn0',
                'travel',
                [],
                [],
            )
        )->shouldReturn(false);
    }

    function it turns a map into an normalized array()
    {
        $this->normalize()->shouldReturn([
            'mapId' => 'e9a01a8a-9d40-476e-a946-06b159cd484a',
            'name' => 'Bons plans sur Nantes',
            'description' => 'Ma vie sur Nantes',
            'cartographersAllowedToEditMap' => ['Pepito', 'Arnaud'],
            'accessibleThroughLink' => false,
            'owner' => 'arn0',
            'tag' => 'city',
            'markers' => [
                [
                    'markerId' => '2e22839b-1917-4609-8a33-9edf7c70ed6e',
                    'mapboxId' => 'poi.76574675',
                    'latitude' => 12.2679890987,
                    'longitude' => 87.213124322,
                    'name' => 'Bubar',
                    'address' => '5 Rue Louis Blanc, 44200 Nantes',
                    'description' => 'Super pub',
                    'link' => 'http://url.com',
                    'categories' => [
                        ['code' => 'alcohol', 'icon' => ''],
                        ['code' => 'bar', 'icon' => 'bar'],
                    ],
                    'addedToMap' => true,
                    'hideOnMapAccessibleThroughLink' => false,
                    'addedAt' =>'2021-11-06 10:29:02.112856+00',
                    'icon' => 'bar',
                    'color' => '#D4930C',
                ],
            ],
            'markerCategories' => ['pub', 'bar']
        ]);
    }
}
