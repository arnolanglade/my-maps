<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Asset;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;
use MyMaps\Domain\Cartography\Command\Map\Asset\AssetId;
use MyMaps\Domain\Cartography\Command\Map\Asset\Content;
use MyMaps\Domain\Cartography\Command\Map\Asset\ExifData;
use MyMaps\Domain\Cartography\Command\Map\Asset\Filename;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use PhpSpec\ObjectBehavior;

class AssetSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new AssetId('02765496-a379-4a06-b7a5-4699ef2e2c8a'),
            new MapId('d78ac5e7-3491-4bd9-b1c7-4e65613442eb'),
            new Filename('my photo.jpg'),
            new Content('content'),
            new Username('arn0'),
            ExifData::fromArray(
                [
                    'COMPUTED' => [
                        'Width' => 200,
                        'Height' => 300,
                    ],
                    'Orientation' => 1,
                    'DateTimeOriginal' => '15-12-2022'
                ]
            ),
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(Asset::class);
    }

    function it creates an asset()
    {
        $this::create(
            '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'my photo.jpg',
            'content',
            'arn0',
            [
                'COMPUTED' => [
                    'Width' => 200,
                    'Height' => 300,
                ],
                'DateTimeOriginal' => '15-12-2022'
            ]
        )->shouldBeLike(Asset::whatever(
            '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'my photo.jpg',
            'content',
            'arn0',200,
            300,
            '15-12-2022',
        ));
    }

    function it builds an asset from whatever()
    {
        $asset = new Asset(
            new AssetId('02765496-a379-4a06-b7a5-4699ef2e2c8a'),
            new MapId('d78ac5e7-3491-4bd9-b1c7-4e65613442eb'),
            new Filename('my-photo.jpg'),
            new Content('content'),
            new Username('arn0'),
            new ExifData(200, 300, new \Safe\DateTimeImmutable('15-12-2022')),
        );

        $this::whatever(
            '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'my-photo.jpg',
            'content',
            'arn0',
            200,
            300,
            '15-12-2022',
        )->shouldBeLike($asset);
        $this::whatever()->shouldBeLike($asset);
    }

    function it builds an asset from state()
    {
        $this::fromState([
            'assetId' => '02765496-a379-4a06-b7a5-4699ef2e2c8a',
             'mapId' => 'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
             'filename' => 'my photo.jpg',
             'content' => 'content',
             'addedBy' => 'arn0',
             'width' => 200,
             'height' => 300,
             'tookAt' => '15-12-2022',
        ])->shouldBeLike(Asset::whatever(
            '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'my photo.jpg',
            'content',
            'arn0',
            200,
            300,
            '15-12-2022',
        ));
    }

    function it raises an error if the given state do not has expected keys()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromState', [[
            'mapId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
        ]]);
    }

    function it has an id()
    {
        $this->id()->shouldBeLike(new AssetId('02765496-a379-4a06-b7a5-4699ef2e2c8a'));
    }


    function it has a path()
    {
        $this->path()->shouldReturn('maps/d78ac5e7-3491-4bd9-b1c7-4e65613442eb/my-photo.jpg');
    }

    function it has a content()
    {
        $this->content()->shouldReturn('content');
    }

    function it checks if the assets has same state than other one()
    {
        $this->hasSameState(Asset::create(
            '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'my photo.jpg',
            'content',
            'arn0',
            [
                'COMPUTED' => [
                    'Width' => 200,
                    'Height' => 300,
                ],
                'DateTimeOriginal' => '15-12-2022'
            ],
        ))->shouldReturn(true);

        $this->hasSameState(Asset::create(
            '4dee3920-387f-4e18-8229-501a909ced02',
            'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'photo2.jpg', 
            'other content',
            'laure',
            [
                'COMPUTED' => [
                    'Width' => 1200,
                    'Height' => 1300,
                ],
                'DateTimeOriginal' => '25-11-2021'
            ],
        ))->shouldReturn(false);
    }

    function it turns a assets into its state normalization()
    {
        $this->toState()->shouldReturn([
            'assetId' => '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'path' => 'maps/d78ac5e7-3491-4bd9-b1c7-4e65613442eb/my-photo.jpg',
            'mapId' => 'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'filename' => 'my-photo.jpg',
            'content' => 'content',
            'width' => 200,
            'height' => 300,
            'addedBy' => 'arn0',
            'tookAt' => '2022-12-15 00:00:00',
        ]);
    }
}
