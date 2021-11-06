<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Domain\Cartography\Query\Map\Marker;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use PhpSpec\ObjectBehavior;

class MarkerSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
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
                ['code' => 'restaurant', 'icon' => 'restaurant'],
            ], 
            false,
            '2021-11-06 10:29:02.112856+00'
        );
    }

    function it is a read model()
    {
        $this->shouldImplement(ReadModel::class);
    }

    function it is initializable()
    {
        $this->shouldHaveType(Marker::class);
    }

    function it creates a marker from state()
    {
        $marker = $this::fromState([
            'markerId' => '2e22839b-1917-4609-8a33-9edf7c70ed6e',
            'mapboxId' => 'poi.76574675',
            'latitude' => 12.2679890987,
            'longitude' => 87.213124322,
            'name' => 'Bubar',
            'address' => '5 Rue Louis Blanc, 44200 Nantes',
            'description' => 'Super pub',
            'link' => 'http://url.com',
            'categoryOrder' => ['restaurant', 'alcohol', 'bar'],
            'categories' => [
                ['code' => 'alcohol', 'icon' => ''],
                ['code' => 'bar', 'icon' => 'bar'],
                ['code' => 'restaurant', 'icon' => 'restaurant'],
            ],
            'hideOnMapAccessibleThroughLink' => false,
            'addedAt' => '2021-11-06 10:29:02.112856+00',
        ]);

        $marker->hasSameState(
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
                    ['code' => 'restaurant', 'icon' => 'restaurant'],
                    ['code' => 'alcohol', 'icon' => ''],
                    ['code' => 'bar', 'icon' => 'bar'],
                ],
                false,
                '2021-11-06 10:29:02.112856+00'
            )
        )->shouldReturn(true);
    }

    function it raises an error if the given state do not has expected keys()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromState', [[
            'markerId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
        ]]);
    }

    function it turns a marker into an normalized array()
    {
        $this->normalize()->shouldReturn([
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
                ['code' => 'restaurant', 'icon' => 'restaurant'],
            ],
            'addedToMap' => true,
            'hideOnMapAccessibleThroughLink' => false,
            'addedAt' => '2021-11-06 10:29:02.112856+00',
            'icon' => 'bar',
            'color' => '#D4930C',
        ]);
    }

    function it turns a marker without any category into an normalized array()
    {
        $this->beConstructedWith(
            '2e22839b-1917-4609-8a33-9edf7c70ed6e',
            'poi.76574675',
            12.2679890987,
            87.213124322,
            'Bubar',
            '5 Rue Louis Blanc, 44200 Nantes',
            'Super pub',
            'http://url.com',
            [],
            false,
            '2021-11-06 10:29:02.112856+00',
        );

        $this->normalize()->shouldReturn([
            'markerId' => '2e22839b-1917-4609-8a33-9edf7c70ed6e',
            'mapboxId' => 'poi.76574675',
            'latitude' => 12.2679890987,
            'longitude' => 87.213124322,
            'name' => 'Bubar',
            'address' => '5 Rue Louis Blanc, 44200 Nantes',
            'description' => 'Super pub',
            'link' => 'http://url.com',
            'categories' => [],
            'addedToMap' => true,
            'hideOnMapAccessibleThroughLink' => false,
            'addedAt' => '2021-11-06 10:29:02.112856+00',
            'icon' => 'marker',
            'color' => '#2196f3',
        ]);
    }

    function it checks if another marker has the same state()
    {
        $this->hasSameState(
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
                    ['code' => 'restaurant', 'icon' => 'restaurant'],
                ],
                false,
                '2021-11-06 10:29:02.112856+00',
            )
        )->shouldReturn(true);

        $this->hasSameState(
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
                    ['code' => 'alcohol', 'icon' => ''],
                    ['code' => 'restaurant', 'icon' => 'restaurant'],
                ],
                true,
                '2021-10-06 10:29:02.112856+00',
            )
        )->shouldReturn(false);
    }
}
