<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;
use MyMaps\Domain\Cartography\Command\Map\MapGallery;
use PhpSpec\ObjectBehavior;

class MapGallerySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            [
                Asset::whatever(assetId: '9c804f1a-9460-41de-b861-2eef986118e8')
            ],
            [
                '9c804f1a-9460-41de-b861-2eef986118e8'
            ]
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapGallery::class);
    }

    function it creates an empty map gallery()
    {
        $this::empty()->shouldBeLike(new MapGallery([]));
    }

    function it builds a map gallery from state()
    {
        $assets = Asset::whatever();

        $this::fromState(\Safe\json_encode([$assets->toState()]))->shouldBeLike(
            new MapGallery([$assets], [])
        );
    }

    function it adds an asset to the map gallery()
    {
        $this->add(Asset::whatever(assetId: '3b83d6bf-c65a-490b-9382-7cef645922f0'))->shouldBeLike(new MapGallery(
            [
                Asset::whatever(assetId: '3b83d6bf-c65a-490b-9382-7cef645922f0'),
                Asset::whatever(assetId: '9c804f1a-9460-41de-b861-2eef986118e8'),
            ],
            [
                '3b83d6bf-c65a-490b-9382-7cef645922f0',
                '9c804f1a-9460-41de-b861-2eef986118e8',
            ],
        ));
    }

    function its state is an empty when there is no added asset()
    {
        $this->beConstructedWith([
            Asset::whatever(assetId: '9c804f1a-9460-41de-b861-2eef986118e8')
        ]);

        $this->toState()->shouldReturn([]);
    }

    function its state only contains added asset()
    {
        $this->toState()->shouldBeLike([
            Asset::whatever(assetId: '9c804f1a-9460-41de-b861-2eef986118e8')->toState(),
        ]);
    }
}
