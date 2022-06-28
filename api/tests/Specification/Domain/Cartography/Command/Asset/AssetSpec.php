<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Asset;

use MyMaps\Domain\Cartography\Command\Asset\Asset;
use MyMaps\Domain\Cartography\Command\Asset\TookAt;
use PhpSpec\ObjectBehavior;

class AssetSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'my photo.jpg',
            200, 
            300,
            'content',
            'arn0',
            new TookAt('15-12-2022'),
        );
    }

    function it create an asset()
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
        )->shouldBeLike(new Asset(
            '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'my photo.jpg',
            200,
            300,
            'content',
            'arn0',
            new TookAt('15-12-2022'),
        ));
    }

    function it is initializable()
    {
        $this->shouldHaveType(Asset::class);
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
        $this->hasSameState(new Asset(
            '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'my photo.jpg',
            200, 
            300,
            'content',
            'arn0',
            new TookAt('15-12-2022'),
        ))->shouldReturn(true);

        $this->hasSameState(new Asset(
            '4dee3920-387f-4e18-8229-501a909ced02',
            'd78ac5e7-3491-4bd9-b1c7-4er5613442eb',
            'photo2.jpg', 
            2200, 
            3200,
            'other content',
            'laure',
            new TookAt('13-11-2022'),
        ))->shouldReturn(false);
    }

    function it turns a assets into its state normalization()
    {
        $this->toState()->shouldReturn([
            'assetId' => '02765496-a379-4a06-b7a5-4699ef2e2c8a',
            'path' => 'maps/d78ac5e7-3491-4bd9-b1c7-4e65613442eb/my-photo.jpg',
            'mapId' => 'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
            'filename' => 'my-photo.jpg',
            'width' => 200,
            'height' => 300,
            'addedBy' => 'arn0',
            'tookAt' => '2022-12-15 00:00:00',
        ]);
    }
}
