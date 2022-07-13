<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;
use MyMaps\Domain\Cartography\Command\Map\MapGallery;
use PhpSpec\ObjectBehavior;

class MapGallerySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(Asset::whatever(assetId: '9c804f1a-9460-41de-b861-2eef986118e8'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapGallery::class);
    }

    function it creates an empty map gallery()
    {
        $this::empty()->shouldBeLike(new MapGallery());
    }

    function it adds an asset to the map gallery()
    {
        $this->add(Asset::whatever(assetId: '3b83d6bf-c65a-490b-9382-7cef645922f0'))->shouldBeLike(new MapGallery(
            Asset::whatever(assetId: '3b83d6bf-c65a-490b-9382-7cef645922f0'),
            Asset::whatever(assetId: '9c804f1a-9460-41de-b861-2eef986118e8'),
        ));
    }

    function it turns the marker list into its state representation()
    {
        $this->toState()->shouldReturn([
            'mapGallery' => [
                Asset::whatever(assetId: '9c804f1a-9460-41de-b861-2eef986118e8')->toState(),
            ],
            'assetToCreate' => [],
        ]);
    }

    function it turns the marker list with an added asset into its state representation()
    {
        $this->add(Asset::whatever(assetId: '3b83d6bf-c65a-490b-9382-7cef645922f0'));

        $this->toState()->shouldReturn([
            'mapGallery' => [
                Asset::whatever(assetId: '9c804f1a-9460-41de-b861-2eef986118e8')->toState(),
            ],
            'assetToCreate' => ['3b83d6bf-c65a-490b-9382-7cef645922f0'],
        ]);
    }
}
